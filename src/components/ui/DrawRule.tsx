"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionPreference } from "@/components/providers/MotionPreferenceProvider";
import { cn } from "@/lib/utils";

interface DrawRuleProps {
  className?: string;
  tone?: "ink" | "pine" | "rule";
}

export function DrawRule({ className, tone = "ink" }: DrawRuleProps) {
  const { reduceMotion } = useMotionPreference();
  const ref = useRef<HTMLDivElement>(null);
  // Default fully drawn so SSR and restricted iframe contexts always render full hairlines.
  const [revealState, setRevealState] = useState<"visible" | "hidden">("visible");

  useEffect(() => {
    if (reduceMotion) {
      setRevealState("visible");
      return;
    }

    const node = ref.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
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

  const bgClass =
    tone === "pine" ? "bg-pine" : tone === "rule" ? "bg-rule" : "bg-ink";

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-reveal={reduceMotion ? "visible" : revealState}
      className={cn("draw-rule h-px w-full", bgClass, className)}
    />
  );
}
