"use client";

import { ArrowUpRight, Search } from "lucide-react";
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
  const activeIdx = Math.max(
    0,
    NAV_SECTIONS.findIndex((section) => section.id === activeSection)
  );

  return (
    <aside
      aria-label="Primary dossier index"
      className="fixed inset-y-0 left-0 z-30 hidden h-screen w-[238px] flex-col justify-between border-r border-ink/20 bg-paper lg:flex xl:w-[258px]"
    >
      {/* Continuous vertical scroll progress hairline along right border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-[2px] bg-transparent"
      >
        <div
          className="h-full w-full origin-top bg-pine"
          style={{
            transform: `scaleY(${reduceMotion ? 0 : scrollProgress.toFixed(4)})`,
          }}
        />
      </div>

      {/* Top identity block */}
      <div>
        <div className="border-b border-ink/20 px-6 py-5">
          <button
            type="button"
            onClick={() => onNavigate("home")}
            className="group flex w-full items-center gap-3 text-left"
          >
            <svg
              aria-hidden="true"
              width="28"
              height="28"
              viewBox="0 0 28 28"
              className="shrink-0"
            >
              <rect
                x="0.5"
                y="0.5"
                width="27"
                height="27"
                fill="#FFFFFF"
                stroke="#0F1513"
                strokeWidth="1"
              />
              <rect x="4" y="4" width="11" height="11" fill="#0B6E4F" />
              <rect x="16" y="4" width="8" height="4" fill="#C46A08" />
              <rect x="4" y="18" width="20" height="6" fill="#0F1513" />
            </svg>
            <div className="min-w-0">
              <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-ink">
                {PROFILE.handle}
              </p>
              <p className="font-mono text-[10px] tracking-[0.1em] text-ink-muted">
                {PROFILE.dossierTag} · {PROFILE.edition}
              </p>
            </div>
          </button>
        </div>

        {/* Scroll-spy section index with gliding active indicator */}
        <nav aria-label="Sections" className="py-4">
          <div className="flex items-center justify-between px-6 pb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
            <span>Index</span>
            <span className="tabular-nums text-pine">
              {String(Math.round(scrollProgress * 100)).padStart(3, "0")}%
            </span>
          </div>

          <div className="relative border-y border-rule/80">
            {/* Persistent gliding active background & 3px pine bar */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[46px] border-l-[3px] border-pine bg-surface transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                transform: `translate3d(0, ${activeIdx * 46}px, 0)`,
              }}
            />

            <ul className="relative z-10 divide-y divide-rule/70">
              {NAV_SECTIONS.map((section) => {
                const isActive = activeSection === section.id;
                return (
                  <li key={section.id} className="h-[46px]">
                    <a
                      href={section.href}
                      aria-current={isActive ? "location" : undefined}
                      onClick={(event) => {
                        event.preventDefault();
                        onNavigate(section.id);
                      }}
                      className={cn(
                        "flex h-full items-center justify-between px-6 text-[13px] transition-colors duration-150",
                        isActive
                          ? "font-semibold text-ink"
                          : "text-ink-muted hover:text-ink"
                      )}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={cn(
                            "font-mono text-[11px] tabular-nums transition-transform duration-200",
                            isActive
                              ? "translate-x-0.5 text-pine"
                              : "text-ink-muted"
                          )}
                        >
                          {section.index}
                        </span>
                        <span className="font-sans tracking-[-0.01em]">
                          {section.label}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "h-1.5 w-1.5 border transition-colors duration-200",
                          isActive
                            ? "border-pine bg-pine"
                            : "border-rule bg-transparent"
                        )}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>
      </div>

      {/* Bottom utility chrome */}
      <div className="border-t border-ink/20 bg-paper">
        <div className="border-b border-rule px-5 py-3">
          <button
            type="button"
            onClick={onOpenSearch}
            className="flex w-full items-center justify-between rounded-[2px] border border-ink/25 bg-surface px-3 py-2 text-left text-[12px] text-ink transition-colors duration-150 hover:border-pine"
            aria-label="Open search and filter command dialog"
          >
            <span className="flex items-center gap-2">
              <Search className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
              <span className="font-medium">Search / Filter</span>
            </span>
            <kbd className="rounded-[2px] border border-rule bg-paper px-1.5 py-0.5 font-mono text-[10px] text-ink-muted">
              Ctrl K
            </kbd>
          </button>
        </div>

        <div className="border-b border-rule px-5 py-3">
          <button
            type="button"
            role="switch"
            aria-checked={reduceMotion}
            onClick={toggleReduceMotion}
            className="flex w-full items-center justify-between rounded-[2px] border border-transparent py-0.5 text-left font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted hover:text-ink"
          >
            <span>Reduce motion</span>
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-[2px] border px-1.5 py-0.5 text-[10px] font-semibold tabular-nums",
                reduceMotion
                  ? "border-amber bg-amber-soft text-amber"
                  : "border-pine/40 bg-pine-soft text-pine"
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "h-1.5 w-1.5",
                  reduceMotion ? "bg-amber" : "bg-pine"
                )}
              />
              {reduceMotion ? "ON" : "OFF"}
            </span>
          </button>
        </div>

        <div className="flex items-center justify-between px-5 py-3 font-mono text-[10px] uppercase tracking-[0.12em]">
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1 text-ink hover:text-pine"
          >
            <span>Resume PDF</span>
            <ArrowUpRight
              className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1 text-ink-muted hover:text-ink"
          >
            <span>GitHub</span>
            <ArrowUpRight
              className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </aside>
  );
}
