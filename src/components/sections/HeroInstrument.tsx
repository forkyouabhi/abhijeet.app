"use client";

import { useEffect, useRef } from "react";
import { useMotionPreference } from "@/components/providers/MotionPreferenceProvider";

export function HeroInstrument() {
  const { reduceMotion } = useMotionPreference();
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const stage = stageRef.current;
    if (!wrap || !stage || reduceMotion) {
      if (stage) stage.style.transform = "translate3d(0, 0, 0)";
      return;
    }

    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!media.matches) return;

    const handleMove = (event: PointerEvent) => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        const rect = wrap.getBoundingClientRect();
        const nx = (event.clientX - rect.left) / rect.width - 0.5;
        const ny = (event.clientY - rect.top) / rect.height - 0.5;
        const tx = Math.max(-8, Math.min(8, nx * 16));
        const ty = Math.max(-8, Math.min(8, ny * 16));
        stage.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
      });
    };

    const handleLeave = () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      stage.style.transform = "translate3d(0, 0, 0)";
    };

    wrap.addEventListener("pointermove", handleMove);
    wrap.addEventListener("pointerleave", handleLeave);
    return () => {
      wrap.removeEventListener("pointermove", handleMove);
      wrap.removeEventListener("pointerleave", handleLeave);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, [reduceMotion]);

  return (
    <div ref={wrapRef} className="relative mx-auto w-full max-w-[420px]">
      <div
        ref={stageRef}
        className="transition-transform duration-300 ease-out"
      >
        <svg
          viewBox="0 0 400 400"
          className="block h-auto w-full select-none"
          role="img"
          aria-label="Minimalist dark Swiss geometric composition with crisp white planes, coordinate crosshairs, rotating arc, and a single Signal Orange square"
        >
          {/* Orthogonal 1px coordinate axes */}
          <line
            x1="0"
            y1="200"
            x2="400"
            y2="200"
            stroke="#FFFFFF"
            strokeOpacity="0.12"
            strokeWidth="1"
          />
          <line
            x1="200"
            y1="0"
            x2="200"
            y2="400"
            stroke="#FFFFFF"
            strokeOpacity="0.12"
            strokeWidth="1"
          />

          {/* Outer slow-rotating dashed coordinate arc */}
          <g transform="translate(200 200)">
            <circle
              r="164"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.14"
              strokeWidth="1"
            />
            <g className="spin-slow">
              <circle
                r="146"
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.28"
                strokeWidth="1"
                strokeDasharray="24 18 4 18"
              />
              <rect x="-2" y="-150" width="4" height="8" fill="#FF4D00" />
            </g>
          </g>

          {/* Overlapping charcoal architectural plane */}
          <rect
            x="92"
            y="148"
            width="168"
            height="148"
            fill="#18181B"
            stroke="#FFFFFF"
            strokeOpacity="0.22"
            strokeWidth="1"
          />

          {/* Pure chalk-white stepped monolith */}
          <polygon
            points="132,116 292,116 292,168 232,168 232,268 132,268"
            fill="#F4F4F5"
          />

          {/* Crisp void cutout inside white monolith */}
          <rect x="164" y="148" width="36" height="36" fill="#09090B" />

          {/* Diagonal hairline vector axis */}
          <line
            x1="64"
            y1="336"
            x2="336"
            y2="64"
            stroke="#FFFFFF"
            strokeOpacity="0.22"
            strokeWidth="1"
          />

          {/* Single sharp Signal International Orange square */}
          <rect x="260" y="232" width="60" height="60" fill="#FF4D00" />

          {/* Fine crosshair dot at axis intersection */}
          <circle cx="200" cy="200" r="3" fill="#09090B" />
        </svg>
      </div>
    </div>
  );
}
