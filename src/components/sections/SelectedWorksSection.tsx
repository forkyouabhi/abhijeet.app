"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import {
  WORK_CATEGORIES,
  WORKS,
  type WorkCategory,
  type WorkItem,
} from "@/data/portfolio";
import { WorkDossierCard } from "@/components/sections/WorkDossierCard";
import { WorkDossierModal } from "@/components/sections/WorkDossierModal";
import { Reveal } from "@/components/ui/Reveal";
import { DrawRule } from "@/components/ui/DrawRule";
import { cn } from "@/lib/utils";

interface SelectedWorksSectionProps {
  activeCategory: WorkCategory;
  onSelectCategory: (category: WorkCategory) => void;
  onOpenSearch: () => void;
}

export function SelectedWorksSection({
  activeCategory,
  onSelectCategory,
  onOpenSearch,
}: SelectedWorksSectionProps) {
  const [activeDossier, setActiveDossier] = useState<WorkItem | null>(null);

  const filteredWorks =
    activeCategory === "All"
      ? WORKS
      : WORKS.filter((item) => item.categories.includes(activeCategory));

  // Pair 03 (poster-pine) + 04 (poster-archive) in an asymmetric editorial diptych when both show.
  const pineWork = filteredWorks.find((w) => w.id === "sdp-auto-assign");
  const archiveWork = filteredWorks.find((w) => w.id === "spot2go");
  const showDiptych = Boolean(pineWork && archiveWork);

  const mainWorks = showDiptych
    ? filteredWorks.filter(
        (w) => w.id !== "sdp-auto-assign" && w.id !== "spot2go"
      )
    : filteredWorks;

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="scroll-mt-28 border-b border-ink/20 bg-paper px-5 py-12 sm:px-8 sm:py-16 lg:scroll-mt-10 lg:px-12 lg:py-20"
    >
      <div className="mx-auto max-w-5xl">
        {/* Asymmetric Monograph Header */}
        <div className="grid grid-cols-1 gap-6 pb-5 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-pine">
              01 / Selected Works
            </p>
            <h2
              id="work-heading"
              className="mt-2 font-display text-[42px] font-normal leading-[1.02] tracking-[-0.02em] text-ink sm:text-[56px]"
            >
              Work, and the <em className="italic">systems behind it.</em>
            </h2>
            <p className="mt-3 max-w-xl text-[14.5px] leading-[1.65] text-ink-muted">
              Each entry is framed as a distinct artifact—interactive desk
              display, dark technical monolith, redacted middleware spec sheet,
              and contrasting poster diptych.
            </p>
          </div>
          <div className="flex items-end justify-between md:col-span-4 md:flex-col md:items-end md:gap-2">
            {/* Minimal geometric monograph vignette */}
            <svg
              aria-hidden="true"
              width="72"
              height="36"
              viewBox="0 0 72 36"
              className="hidden md:block"
            >
              <circle cx="16" cy="18" r="12" fill="none" stroke="#0F1513" strokeWidth="1" />
              <line x1="28" y1="18" x2="54" y2="18" stroke="#0B6E4F" strokeWidth="1.5" />
              <rect x="54" y="10" width="16" height="16" fill="#0F1513" />
              <rect x="59" y="15" width="6" height="6" fill="#C46A08" />
            </svg>
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted tabular-nums">
              Showing {String(filteredWorks.length).padStart(2, "0")} /{" "}
              {String(WORKS.length).padStart(2, "0")}
            </p>
          </div>
        </div>
        <DrawRule tone="ink" />

        {/* Category filter toolbar */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div
            role="group"
            aria-label="Filter selected works by category"
            className="flex flex-wrap gap-1.5"
          >
            {WORK_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onSelectCategory(category)}
                  className={cn(
                    "rounded-[2px] border px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] transition-colors duration-150",
                    isSelected
                      ? "border-pine bg-pine text-white"
                      : "border-ink/20 bg-surface text-ink-muted hover:border-ink hover:text-ink"
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenSearch}
            className="hidden items-center gap-2 rounded-[2px] border border-rule bg-surface px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted transition-colors duration-150 hover:border-pine hover:text-ink sm:inline-flex"
          >
            <Search className="h-3 w-3" aria-hidden="true" />
            <span>Quick Filter (⌘K)</span>
          </button>
        </div>

        {/* Bespoke editorial spreads */}
        <div className="mt-8 space-y-8">
          {mainWorks.length > 0 ? (
            mainWorks.map((work, idx) => (
              <Reveal key={work.id} delayMs={Math.min(idx * 55, 160)}>
                <WorkDossierCard
                  work={work}
                  onOpenDossier={setActiveDossier}
                />
              </Reveal>
            ))
          ) : !showDiptych ? (
            <div className="rounded-[2px] border border-rule bg-surface px-6 py-12 text-center">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                No entries in &ldquo;{activeCategory}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => onSelectCategory("All")}
                className="mt-3 rounded-[2px] border border-ink px-4 py-2 font-mono text-[11px] uppercase tracking-[0.1em] text-ink hover:bg-paper"
              >
                Show all works
              </button>
            </div>
          ) : null}

          {/* Asymmetric Poster Diptych: 03 (Signal Pine) + 04 (Archival Stone) */}
          {showDiptych && pineWork && archiveWork && (
            <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
              <Reveal className="lg:col-span-7">
                <WorkDossierCard
                  work={pineWork}
                  onOpenDossier={setActiveDossier}
                  compact
                />
              </Reveal>
              <Reveal delayMs={80} className="lg:col-span-5">
                <WorkDossierCard
                  work={archiveWork}
                  onOpenDossier={setActiveDossier}
                  compact
                />
              </Reveal>
            </div>
          )}
        </div>
      </div>

      <WorkDossierModal
        work={activeDossier}
        onClose={() => setActiveDossier(null)}
      />
    </section>
  );
}
