"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useMotionPreference } from "@/components/providers/MotionPreferenceProvider";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

export function Reveal({ children, className, delayMs = 0 }: RevealProps) {
  const { reduceMotion } = useMotionPreference();
  const ref = useRef<HTMLDivElement>(null);
  // Default visible so SSR, first paint, and restricted iframe contexts never stay ghosted.
  const [revealState, setRevealState] = useState<"visible" | "hidden">("visible");

  useEffect(() => {
    if (reduceMotion) {
      setRevealState("visible");
      return;
    }

    const node = ref.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
    // Only defer elements strictly below the current viewport fold.
    if (rect.top <= window.innerHeight * 0.96) {
      setRevealState("visible");
      return;
    }

    setRevealState("hidden");

    let done = false;
    let observer: IntersectionObserver | null = null;

    const cleanup = () => {
      if (observer) {
        observer.disconnect();
        observer = null;
      }
      window.removeEventListener("scroll", checkInView);
      window.removeEventListener("resize", checkInView);
    };

    const show = () => {
      if (done) return;
      done = true;
      setRevealState("visible");
      cleanup();
    };

    const checkInView = () => {
      const top = node.getBoundingClientRect().top;
      if (top <= window.innerHeight * 0.98) {
        show();
      }
    };

    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
              show();
              break;
            }
          }
        },
        { threshold: 0 }
      );
      observer.observe(node);
    }

    window.addEventListener("scroll", checkInView, { passive: true });
    window.addEventListener("resize", checkInView, { passive: true });

    return cleanup;
  }, [reduceMotion]);

  return (
    <div
      ref={ref}
      data-reveal={reduceMotion ? "visible" : revealState}
      style={
        !reduceMotion && delayMs > 0
          ? { transitionDelay: `${delayMs}ms` }
          : undefined
      }
      className={cn("dossier-reveal", className)}
    >
      {children}
    </div>
  );
}
