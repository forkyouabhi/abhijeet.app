"use client";

import { Search } from "lucide-react";
import {
  WORK_CATEGORIES,
  WORKS,
  type WorkCategory,
} from "@/data/portfolio";
import { WorkDossierCard } from "@/components/sections/WorkDossierCard";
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
  const filteredWorks =
    activeCategory === "All"
      ? WORKS
      : WORKS.filter((item) => item.categories.includes(activeCategory));

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="scroll-mt-28 border-b border-ink/20 bg-paper px-5 py-12 sm:px-8 sm:py-16 lg:scroll-mt-10 lg:px-12 lg:py-20"
    >
      <div className="mx-auto max-w-5xl">
        {/* Section header */}
        <div className="flex flex-col justify-between gap-4 pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-pine">
              01 / Selected Works
            </p>
            <h2
              id="work-heading"
              className="mt-2 font-display text-[38px] font-normal leading-[1.05] tracking-[-0.02em] text-ink sm:text-[48px]"
            >
              Vetted systems &amp; <em className="italic">case studies.</em>
            </h2>
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted tabular-nums">
            Showing {String(filteredWorks.length).padStart(2, "0")} /{" "}
            {String(WORKS.length).padStart(2, "0")}
          </p>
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

        {/* Dossier cards */}
        <div className="mt-7 space-y-6">
          {filteredWorks.length > 0 ? (
            filteredWorks.map((work, idx) => (
              <Reveal key={work.id} delayMs={Math.min(idx * 65, 220)}>
                <WorkDossierCard work={work} />
              </Reveal>
            ))
          ) : (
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
          )}
        </div>
      </div>
    </section>
  );
}
