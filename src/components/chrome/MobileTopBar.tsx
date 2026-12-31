"use client";

import { NAV_SECTIONS, type NavSection } from "@/data/portfolio";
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
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-canvas lg:hidden">
      <div className="flex items-center justify-between px-4 py-2.5">
        <button
          type="button"
          onClick={() => onNavigate("home")}
          className="flex items-center gap-2 text-left"
        >
          <span aria-hidden="true" className="inline-block h-1.5 w-1.5 bg-accent" />
          <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.16em] text-ink">
            ABHIJEET.APP
          </span>
        </button>

        <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.1em]">
          <button
            type="button"
            role="switch"
            aria-checked={reduceMotion}
            onClick={toggleReduceMotion}
            aria-label="Toggle reduce motion"
            className={reduceMotion ? "text-accent" : "text-ink-muted hover:text-ink"}
          >
            Motion {reduceMotion ? "OFF" : "ON"}
          </button>

          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Open search and filter modal"
            className="text-ink-muted hover:text-ink"
          >
            Filter
          </button>
        </div>
      </div>

      <nav aria-label="Mobile dossier index" className="border-t border-white/10">
        <ul className="grid grid-cols-5">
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
                    "flex items-center justify-center gap-1 border-b py-2 font-mono text-[10px] tabular-nums transition-colors",
                    isActive
                      ? "border-accent text-ink"
                      : "border-transparent text-ink-muted hover:text-ink"
                  )}
                >
                  <span className={isActive ? "text-accent" : "text-ink-dim"}>
                    {section.index}
                  </span>
                  <span className="hidden sm:inline">{section.shortLabel}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Thin 1px Signal Orange scroll progress hairline */}
      <div aria-hidden="true" className="h-px w-full overflow-hidden bg-transparent">
        <div
          className="h-full w-full origin-left bg-accent"
          style={{
            transform: `scaleX(${reduceMotion ? 0 : scrollProgress.toFixed(4)})`,
          }}
        />
      </div>
    </header>
  );
}
