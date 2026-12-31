"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionPreference } from "@/components/providers/MotionPreferenceProvider";
import { cn } from "@/lib/utils";

interface DrawRuleProps {
  className?: string;
  tone?: "rule" | "strong" | "accent";
}

export function DrawRule({ className, tone = "rule" }: DrawRuleProps) {
  const { reduceMotion } = useMotionPreference();
  const ref = useRef<HTMLDivElement>(null);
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
      if (node.getBoundingClientRect().top <= window.innerHeight * 0.98) {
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
    tone === "accent"
      ? "bg-accent"
      : tone === "strong"
      ? "bg-white/25"
      : "bg-white/12";

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-reveal={reduceMotion ? "visible" : revealState}
      className={cn("draw-rule h-px w-full", bgClass, className)}
    />
  );
}
