"use client";

import { ArrowUpRight } from "lucide-react";
import { NAV_SECTIONS, PROFILE, type NavSection } from "@/data/portfolio";
import { useMotionPreference } from "@/components/providers/MotionPreferenceProvider";
import { cn } from "@/lib/utils";

interface IndexRailProps {
  activeSection: NavSection["id"];
  scrollProgress: number;
  onNavigate: (id: NavSection["id"]) => void;
  onOpenSearch: () => void;
}

export function IndexRail({
  activeSection,
  scrollProgress,
  onNavigate,
  onOpenSearch,
}: IndexRailProps) {
  const { reduceMotion, toggleReduceMotion } = useMotionPreference();

  return (
    <aside
      aria-label="Primary dossier index"
      className="fixed inset-y-0 left-0 z-30 hidden h-screen w-[168px] flex-col justify-between border-r border-white/10 bg-canvas px-6 py-8 lg:flex"
    >
      {/* Single 1px Signal Orange scroll progress hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-[-1px] w-px bg-transparent"
      >
        <div
          className="h-full w-full origin-top bg-accent"
          style={{
            transform: `scaleY(${reduceMotion ? 0 : scrollProgress.toFixed(4)})`,
          }}
        />
      </div>

      {/* Top minimal wordmark */}
      <div>
        <button
          type="button"
          onClick={() => onNavigate("home")}
          className="group flex items-center gap-2 text-left"
        >
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-1.5 shrink-0 bg-accent"
          />
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-ink">
            ABHIJEET
          </span>
        </button>

        {/* Quiet open vertical index list */}
        <nav aria-label="Sections" className="mt-14">
          <ul className="space-y-4">
            {NAV_SECTIONS.map((section) => {
              const isActive = activeSection === section.id;
              return (
                <li key={section.id}>
                  <a
                    href={section.href}
                    aria-current={isActive ? "location" : undefined}
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate(section.id);
                    }}
                    className={cn(
                      "group flex items-center gap-2.5 text-[12px] transition-all duration-200",
                      isActive
                        ? "translate-x-1 text-ink"
                        : "text-ink-muted hover:text-ink"
                    )}
                  >
                    <span
                      className={cn(
                        "font-mono text-[10px] tabular-nums",
                        isActive ? "text-accent" : "text-ink-dim group-hover:text-ink-muted"
                      )}
                    >
                      {section.index}
                    </span>
                    <span className="font-display font-medium tracking-[-0.01em]">
                      {section.label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Bottom bare utility triggers */}
      <div className="space-y-3 font-mono text-[10px] uppercase tracking-[0.12em]">
        <button
          type="button"
          onClick={onOpenSearch}
          aria-label="Open search and filter command dialog"
          className="flex w-full items-center justify-between text-ink-muted transition-colors duration-150 hover:text-ink"
        >
          <span>Search</span>
          <span className="text-ink-dim">⌘K</span>
        </button>

        <button
          type="button"
          role="switch"
          aria-checked={reduceMotion}
          onClick={toggleReduceMotion}
          className="flex w-full items-center justify-between text-ink-muted transition-colors duration-150 hover:text-ink"
        >
          <span>Motion</span>
          <span className={reduceMotion ? "text-accent" : "text-ink-dim"}>
            {reduceMotion ? "OFF" : "ON"}
          </span>
        </button>

        <div className="pt-2 border-t border-white/10">
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-ink-muted transition-colors duration-150 hover:text-ink"
          >
            <span>Resume</span>
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </aside>
  );
}
