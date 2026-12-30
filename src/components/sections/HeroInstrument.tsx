"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useMotionPreference } from "@/components/providers/MotionPreferenceProvider";
import { cn } from "@/lib/utils";

interface HeroInstrumentProps {
  onJumpToWork: (workId: string) => void;
  scrollProgress: number;
}

interface SchematicModule {
  id: "kanto" | "priotool" | "sdp-auto-assign";
  code: string;
  label: string;
  detail: string;
  status: string;
}

const MODULES: SchematicModule[] = [
  {
    id: "kanto",
    code: "01",
    label: "KANTO",
    detail: "FastAPI + per-user cache · SSRF guard · Live SaaS",
    status: "LIVE",
  },
  {
    id: "priotool",
    code: "02",
    label: "PRIOTOOL",
    detail: "Python + SQLAlchemy middleware · Teradata (redacted)",
    status: "CASE STUDY",
  },
  {
    id: "sdp-auto-assign",
    code: "03",
    label: "NWMO ZIA",
    detail: "ServiceDesk Plus predictive ticket routing · Fallback guard",
    status: "CASE STUDY",
  },
];

export function HeroInstrument({
  onJumpToWork,
  scrollProgress,
}: HeroInstrumentProps) {
  const { reduceMotion } = useMotionPreference();
  const [hoveredId, setHoveredId] = useState<SchematicModule["id"] | null>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  const activeModule =
    MODULES.find((m) => m.id === hoveredId) ?? MODULES[0];

  // Subtle pointer parallax (desktop fine pointers only, pure transform)
  useEffect(() => {
    const frame = frameRef.current;
    const stage = stageRef.current;
    if (!frame || !stage || reduceMotion) {
      if (stage) stage.style.transform = "translate3d(0, 0, 0)";
      return;
    }

    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!media.matches) return;

    const handleMove = (event: PointerEvent) => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        const rect = frame.getBoundingClientRect();
        const nx = (event.clientX - rect.left) / rect.width - 0.5;
        const ny = (event.clientY - rect.top) / rect.height - 0.5;
        const tx = Math.max(-8, Math.min(8, nx * 16));
        const ty = Math.max(-8, Math.min(8, ny * 16));
        stage.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(
          2
        )}px, 0)`;
      });
    };

    const handleLeave = () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      stage.style.transform = "translate3d(0, 0, 0)";
    };

    frame.addEventListener("pointermove", handleMove);
    frame.addEventListener("pointerleave", handleLeave);
    return () => {
      frame.removeEventListener("pointermove", handleMove);
      frame.removeEventListener("pointerleave", handleLeave);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, [reduceMotion]);

  const vernierShift = reduceMotion ? 0 : Math.round(scrollProgress * -28);

  return (
    <figure className="m-0 w-full">
      <div
        ref={frameRef}
        className="relative overflow-hidden rounded-[2px] border border-ink/25 bg-paper"
      >
        {/* Top instrument bezel strip */}
        <div className="flex items-center justify-between border-b border-rule bg-surface px-3.5 py-2 font-mono text-[9.5px] uppercase tracking-[0.14em] text-ink-muted">
          <span className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className={cn(
                "inline-block h-1.5 w-1.5 bg-pine",
                !reduceMotion && "signal-blink"
              )}
            />
            <span>SYS.SCHEMATIC // V2</span>
          </span>
          <span className="tabular-nums">
            {reduceMotion ? "STATIC" : "LIVE BUS"}
          </span>
        </div>

        {/* Parallax SVG instrument canvas */}
        <div
          ref={stageRef}
          className="relative p-3 sm:p-4 transition-transform duration-300 ease-out"
        >
          <svg
            viewBox="0 0 460 320"
            className="block h-auto w-full select-none"
            role="img"
            aria-label="Interactive modular systems schematic linking Kanto, PrioTool, and NWMO Zia AI modules with animated signal buses"
          >
            {/* Drafting grid background */}
            <rect x="0" y="0" width="460" height="320" fill="#F2F4F2" />
            <g stroke="#CBD3CF" strokeWidth="1" opacity="0.75">
              <line x1="46" y1="0" x2="46" y2="320" />
              <line x1="92" y1="0" x2="92" y2="320" />
              <line x1="138" y1="0" x2="138" y2="320" />
              <line x1="184" y1="0" x2="184" y2="320" />
              <line x1="230" y1="0" x2="230" y2="320" />
              <line x1="276" y1="0" x2="276" y2="320" />
              <line x1="322" y1="0" x2="322" y2="320" />
              <line x1="368" y1="0" x2="368" y2="320" />
              <line x1="414" y1="0" x2="414" y2="320" />
              <line x1="0" y1="40" x2="460" y2="40" />
              <line x1="0" y1="80" x2="460" y2="80" />
              <line x1="0" y1="120" x2="460" y2="120" />
              <line x1="0" y1="160" x2="460" y2="160" />
              <line x1="0" y1="200" x2="460" y2="200" />
              <line x1="0" y1="240" x2="460" y2="240" />
              <line x1="0" y1="280" x2="460" y2="280" />
            </g>

            {/* Concentric counter-rotating drafting oscilloscope rings */}
            <g transform="translate(230 160)">
              <circle
                r="128"
                fill="none"
                stroke="#0F1513"
                strokeOpacity="0.16"
                strokeWidth="1"
              />
              <g className="spin-slow">
                <circle
                  r="116"
                  fill="none"
                  stroke="#0B6E4F"
                  strokeOpacity="0.55"
                  strokeWidth="1.25"
                  strokeDasharray="18 14 4 14"
                />
                <rect x="-2" y="-120" width="4" height="8" fill="#0B6E4F" />
                <rect x="-2" y="112" width="4" height="8" fill="#0B6E4F" />
              </g>
              <g className="spin-reverse">
                <circle
                  r="86"
                  fill="none"
                  stroke="#C46A08"
                  strokeOpacity="0.65"
                  strokeWidth="1"
                  strokeDasharray="8 10"
                />
                <rect x="82" y="-2" width="8" height="4" fill="#C46A08" />
                <rect x="-90" y="-2" width="8" height="4" fill="#C46A08" />
              </g>
              {/* Crosshair center reticle */}
              <line x1="-18" y1="0" x2="18" y2="0" stroke="#0F1513" strokeWidth="1" strokeOpacity="0.45" />
              <line x1="0" y1="-18" x2="0" y2="18" stroke="#0F1513" strokeWidth="1" strokeOpacity="0.45" />
              <rect x="-3" y="-3" width="6" height="6" fill="#0F1513" />
            </g>

            {/* Orthogonal hairline signal buses */}
            <g stroke="#0F1513" strokeWidth="1.2" fill="none">
              <path d="M 150 92 H 230 V 160" />
              <path d="M 230 160 V 228 H 184" />
              <path d="M 230 160 H 302 V 148" />
            </g>

            {/* Animated rectangular signal packets along buses */}
            <rect
              x="160"
              y="89"
              width="12"
              height="6"
              fill="#0B6E4F"
              className="bus-pulse-x"
            />
            <rect
              x="227"
              y="108"
              width="6"
              height="12"
              fill="#0B6E4F"
              className="bus-pulse-y"
              style={{ animationDelay: "0.7s" }}
            />
            <rect
              x="240"
              y="157"
              width="12"
              height="6"
              fill="#C46A08"
              className="bus-pulse-x"
              style={{ animationDelay: "1.2s" }}
            />

            {/* Module 01: KANTO (Pine stepped monolith) */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Jump to 01 Kanto"
              className="cursor-pointer outline-none focus-visible:opacity-90"
              onMouseEnter={() => setHoveredId("kanto")}
              onFocus={() => setHoveredId("kanto")}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => onJumpToWork("kanto")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onJumpToWork("kanto");
                }
              }}
            >
              <rect
                x="28"
                y="46"
                width="124"
                height="82"
                fill={hoveredId === "kanto" ? "#0B6E4F" : "#FFFFFF"}
                stroke="#0F1513"
                strokeWidth="1.25"
              />
              <rect x="28" y="46" width="124" height="6" fill="#0B6E4F" />
              <rect
                x="40"
                y="62"
                width="10"
                height="10"
                fill={hoveredId === "kanto" ? "#FFFFFF" : "#0B6E4F"}
              />
              <text
                x="56"
                y="71"
                fill={hoveredId === "kanto" ? "#FFFFFF" : "#4E5A56"}
                fontFamily="var(--font-ibm-plex-mono), monospace"
                fontSize="9"
                letterSpacing="1"
              >
                01 / LIVE
              </text>
              <text
                x="40"
                y="96"
                fill={hoveredId === "kanto" ? "#FFFFFF" : "#0F1513"}
                fontFamily="var(--font-instrument-serif), Georgia, serif"
                fontSize="24"
              >
                Kanto
              </text>
              <text
                x="40"
                y="114"
                fill={hoveredId === "kanto" ? "#E3F2EC" : "#4E5A56"}
                fontFamily="var(--font-ibm-plex-mono), monospace"
                fontSize="8.5"
              >
                SSRF · FASTAPI
              </text>
            </g>

            {/* Module 02: PRIOTOOL (Carbon matrix block) */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Jump to 02 PrioTool"
              className="cursor-pointer outline-none focus-visible:opacity-90"
              onMouseEnter={() => setHoveredId("priotool")}
              onFocus={() => setHoveredId("priotool")}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => onJumpToWork("priotool")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onJumpToWork("priotool");
                }
              }}
            >
              <rect
                x="56"
                y="188"
                width="128"
                height="82"
                fill={hoveredId === "priotool" ? "#0F1513" : "#FFFFFF"}
                stroke="#0F1513"
                strokeWidth="1.25"
              />
              <rect x="56" y="188" width="128" height="6" fill="#0F1513" />
              <g
                fill={hoveredId === "priotool" ? "#0B6E4F" : "#0F1513"}
                opacity="0.9"
              >
                <rect x="68" y="204" width="6" height="6" />
                <rect x="77" y="204" width="6" height="6" />
                <rect x="86" y="204" width="6" height="6" />
              </g>
              <text
                x="100"
                y="211"
                fill={hoveredId === "priotool" ? "#CBD3CF" : "#4E5A56"}
                fontFamily="var(--font-ibm-plex-mono), monospace"
                fontSize="8.5"
                letterSpacing="0.8"
              >
                02 / CASE
              </text>
              <text
                x="68"
                y="238"
                fill={hoveredId === "priotool" ? "#FFFFFF" : "#0F1513"}
                fontFamily="var(--font-instrument-serif), Georgia, serif"
                fontSize="24"
              >
                PrioTool
              </text>
              <text
                x="68"
                y="256"
                fill={hoveredId === "priotool" ? "#CBD3CF" : "#4E5A56"}
                fontFamily="var(--font-ibm-plex-mono), monospace"
                fontSize="8.5"
              >
                SQLA · TERADATA
              </text>
            </g>

            {/* Module 03: NWMO ZIA (Amber precision block) */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Jump to 03 ServiceDesk Plus Auto-Assign"
              className="cursor-pointer outline-none focus-visible:opacity-90"
              onMouseEnter={() => setHoveredId("sdp-auto-assign")}
              onFocus={() => setHoveredId("sdp-auto-assign")}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => onJumpToWork("sdp-auto-assign")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onJumpToWork("sdp-auto-assign");
                }
              }}
            >
              <rect
                x="300"
                y="108"
                width="132"
                height="86"
                fill={hoveredId === "sdp-auto-assign" ? "#C46A08" : "#FFFFFF"}
                stroke="#0F1513"
                strokeWidth="1.25"
              />
              <rect x="300" y="108" width="132" height="6" fill="#C46A08" />
              <rect
                x="312"
                y="124"
                width="12"
                height="4"
                fill={hoveredId === "sdp-auto-assign" ? "#FFFFFF" : "#C46A08"}
              />
              <text
                x="330"
                y="130"
                fill={hoveredId === "sdp-auto-assign" ? "#FFFFFF" : "#4E5A56"}
                fontFamily="var(--font-ibm-plex-mono), monospace"
                fontSize="8.5"
                letterSpacing="0.8"
              >
                03 / AUTO
              </text>
              <text
                x="312"
                y="158"
                fill={hoveredId === "sdp-auto-assign" ? "#FFFFFF" : "#0F1513"}
                fontFamily="var(--font-instrument-serif), Georgia, serif"
                fontSize="23"
              >
                NWMO Zia
              </text>
              <text
                x="312"
                y="177"
                fill={hoveredId === "sdp-auto-assign" ? "#FCF0E1" : "#4E5A56"}
                fontFamily="var(--font-ibm-plex-mono), monospace"
                fontSize="8.5"
              >
                ITSM · ROUTING
              </text>
            </g>

            {/* Corner crosshair ticks */}
            <g stroke="#0F1513" strokeWidth="1">
              <path d="M10 20 V10 H20" fill="none" />
              <path d="M440 10 H450 V20" fill="none" />
              <path d="M10 300 V310 H20" fill="none" />
              <path d="M440 310 H450 V300" fill="none" />
            </g>
          </svg>
        </div>

        {/* Mechanical vernier scroll ruler strip */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-t border-rule bg-surface-alt px-3 py-1.5"
        >
          <div
            className="flex items-center gap-3 whitespace-nowrap font-mono text-[8.5px] text-ink-muted/80 tabular-nums transition-transform duration-100 ease-out"
            style={{ transform: `translate3d(${vernierShift}px, 0, 0)` }}
          >
            {Array.from({ length: 16 }).map((_, idx) => (
              <span key={idx} className="inline-flex items-center gap-2">
                <span>{String(idx * 10).padStart(3, "0")}</span>
                <span className="inline-block h-2 w-px bg-ink/30" />
                <span className="inline-block h-1 w-px bg-ink/20" />
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Live interactive readout caption */}
      <figcaption className="mt-2.5 flex items-center justify-between gap-2 rounded-[2px] border border-rule bg-surface px-3 py-2 font-mono text-[10px]">
        <div className="min-w-0 truncate">
          <span className="font-semibold text-pine">
            [{activeModule.code} {activeModule.label}]
          </span>{" "}
          <span className="text-ink-muted">{activeModule.detail}</span>
        </div>
        <button
          type="button"
          onClick={() => onJumpToWork(activeModule.id)}
          className="inline-flex shrink-0 items-center gap-1 uppercase tracking-[0.08em] text-ink hover:text-pine"
        >
          <span>Open</span>
          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
        </button>
      </figcaption>
    </figure>
  );
}
