"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

const STORAGE_KEY = "abhijeet-reduce-motion";

interface MotionPreferenceContextValue {
  reduceMotion: boolean;
  setReduceMotion: (next: boolean) => void;
  toggleReduceMotion: () => void;
}

const MotionPreferenceContext = createContext<MotionPreferenceContextValue>({
  reduceMotion: false,
  setReduceMotion: () => {},
  toggleReduceMotion: () => {},
});

export function MotionPreferenceProvider({
  children,
}: {
  children: ReactNode;
}) {
  // Always start false during SSR to prevent React hydration mismatches.
  const [reduceMotion, setReduceMotionState] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(STORAGE_KEY);
    } catch {
      stored = null;
    }

    const initial = stored === "true" ? true : stored === "false" ? false : media.matches;
    setReduceMotionState(initial);
    document.documentElement.dataset.reduceMotion = initial ? "true" : "false";

    const handleChange = (event: MediaQueryListEvent) => {
      try {
        if (window.localStorage.getItem(STORAGE_KEY) !== null) return;
      } catch {
        // Ignore storage restrictions
      }
      setReduceMotionState(event.matches);
      document.documentElement.dataset.reduceMotion = event.matches ? "true" : "false";
    };

    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  const setReduceMotion = useCallback((next: boolean) => {
    setReduceMotionState(next);
    document.documentElement.dataset.reduceMotion = next ? "true" : "false";
    try {
      window.localStorage.setItem(STORAGE_KEY, String(next));
    } catch {
      // Ignore storage errors in private browsing contexts
    }
  }, []);

  const toggleReduceMotion = useCallback(() => {
    setReduceMotionState((prev) => {
      const next = !prev;
      document.documentElement.dataset.reduceMotion = next ? "true" : "false";
      try {
        window.localStorage.setItem(STORAGE_KEY, String(next));
      } catch {
        // Ignore storage errors in private browsing contexts
      }
      return next;
    });
  }, []);

  return (
    <MotionPreferenceContext.Provider
      value={{ reduceMotion, setReduceMotion, toggleReduceMotion }}
    >
      {children}
    </MotionPreferenceContext.Provider>
  );
}

export function useMotionPreference() {
  return useContext(MotionPreferenceContext);
}
