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
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reduceMotion) {
      setVisible(true);
      return;
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reduceMotion]);

  const bgClass =
    tone === "pine" ? "bg-pine" : tone === "rule" ? "bg-rule" : "bg-ink";

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-visible={reduceMotion || visible ? "true" : "false"}
      className={cn("draw-rule h-px w-full", bgClass, className)}
    />
  );
}
