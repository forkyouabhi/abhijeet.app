"use client";

import { Search } from "lucide-react";
import { NAV_SECTIONS, PROFILE, type NavSection } from "@/data/portfolio";
import { useMotionPreference } from "@/components/providers/MotionPreferenceProvider";
import { cn } from "@/lib/utils";

interface MobileTopBarProps {
  activeSection: NavSection["id"];
  scrollProgress: number;
  onNavigate: (id: NavSection["id"]) => void;
  onOpenSearch: () => void;
}

export function MobileTopBar({
  activeSection,
  scrollProgress,
  onNavigate,
  onOpenSearch,
}: MobileTopBarProps) {
  const { reduceMotion, toggleReduceMotion } = useMotionPreference();

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-ink/20 bg-paper lg:hidden">
      {/* Row 1: Identity & utility controls */}
      <div className="flex items-center justify-between gap-2 px-4 py-2.5">
        <button
          type="button"
          onClick={() => onNavigate("home")}
          className="flex min-w-0 items-center gap-2 text-left"
        >
          <span
            aria-hidden="true"
            className={cn(
              "inline-block h-2.5 w-2.5 shrink-0 bg-pine",
              !reduceMotion && "signal-blink"
            )}
          />
          <span className="truncate font-mono text-[11px] font-semibold tracking-[0.12em] text-ink">
            {PROFILE.handle}
          </span>
        </button>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            role="switch"
            aria-checked={reduceMotion}
            onClick={toggleReduceMotion}
            aria-label="Toggle reduce motion"
            className={cn(
              "inline-flex items-center gap-1 rounded-[2px] border px-2 py-1 font-mono text-[10px] uppercase tracking-[0.06em]",
              reduceMotion
                ? "border-amber bg-amber-soft text-amber"
                : "border-pine/40 bg-pine-soft text-pine"
            )}
          >
            <span>Motion</span>
            <span className="font-semibold">{reduceMotion ? "OFF" : "ON"}</span>
          </button>

          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Open search and filter modal"
            className="inline-flex items-center gap-1.5 rounded-[2px] border border-ink/25 bg-surface px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-ink"
          >
            <Search className="h-3 w-3" aria-hidden="true" />
            <span>Filter</span>
          </button>
        </div>
      </div>

      {/* Row 2: Compact indexed navigation */}
      <nav
        aria-label="Mobile dossier index"
        className="border-t border-rule bg-surface"
      >
        <ul className="grid grid-cols-5 divide-x divide-rule">
          {NAV_SECTIONS.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <li key={section.id} className="min-w-0">
                <a
                  href={section.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate(section.id);
                  }}
                  className={cn(
                    "flex flex-col items-center justify-center border-b-2 px-1 py-2 text-center",
                    isActive
                      ? "border-pine bg-paper text-ink"
                      : "border-transparent text-ink-muted hover:text-ink"
                  )}
                >
                  <span
                    className={cn(
                      "font-mono text-[9px] leading-none tabular-nums",
                      isActive ? "text-pine" : "text-ink-muted"
                    )}
                  >
                    {section.index}
                  </span>
                  <span className="mt-1 truncate font-sans text-[11px] font-medium leading-none">
                    {section.shortLabel}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Horizontal scroll-progress hairline */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full overflow-hidden bg-transparent"
      >
        <div
          className="h-full w-full origin-left bg-pine"
          style={{
            transform: `scaleX(${reduceMotion ? 0 : scrollProgress.toFixed(4)})`,
          }}
        />
      </div>
    </header>
  );
}
