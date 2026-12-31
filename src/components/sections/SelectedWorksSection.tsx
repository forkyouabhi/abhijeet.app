"use client";

import { useState } from "react";
import {
  WORK_CATEGORIES,
  WORKS,
  type WorkCategory,
  type WorkItem,
} from "@/data/portfolio";
import { WorkDossierCard } from "@/components/sections/WorkDossierCard";
import { WorkDossierModal } from "@/components/sections/WorkDossierModal";
import { Reveal } from "@/components/ui/Reveal";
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

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="scroll-mt-24 border-t border-white/15 bg-canvas px-6 py-20 sm:px-10 lg:scroll-mt-0 lg:px-16 lg:py-28 xl:px-20"
    >
      <div className="max-w-6xl">
        {/* Clean editorial header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-accent">
              01 / Selected Works
            </p>
            <h2
              id="work-heading"
              className="mt-3 font-display text-[36px] font-bold leading-[1.04] tracking-[-0.03em] text-ink sm:text-[48px]"
            >
              Systems &amp; case studies.
            </h2>
          </div>

          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-dim tabular-nums">
            {String(filteredWorks.length).padStart(2, "0")} /{" "}
            {String(WORKS.length).padStart(2, "0")}
          </p>
        </div>

        {/* Bare underlined inline category filter bar */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/10">
          <div
            role="group"
            aria-label="Filter selected works by category"
            className="flex flex-wrap items-center gap-6"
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
                    "-mb-px border-b pb-3 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors",
                    isSelected
                      ? "border-accent text-ink"
                      : "border-transparent text-ink-muted hover:text-ink"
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
            className="mb-3 hidden font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-dim transition-colors hover:text-ink sm:inline-block"
          >
            Search ⌘K
          </button>
        </div>

        {/* Open hairline work rows */}
        <div className="mt-2">
          {filteredWorks.length > 0 ? (
            filteredWorks.map((work, idx) => (
              <Reveal key={work.id} delayMs={Math.min(idx * 50, 150)}>
                <WorkDossierCard
                  work={work}
                  onOpenDossier={setActiveDossier}
                />
              </Reveal>
            ))
          ) : (
            <div className="py-16 text-center">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                No entries in &ldquo;{activeCategory}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => onSelectCategory("All")}
                className="mt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-accent hover:underline"
              >
                Show all works
              </button>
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
