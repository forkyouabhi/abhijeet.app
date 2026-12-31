"use client";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { HeroInstrument } from "@/components/sections/HeroInstrument";

interface HeroSectionProps {
  onExploreWork: () => void;
  onOpenSearch: () => void;
}

export function HeroSection({ onExploreWork, onOpenSearch }: HeroSectionProps) {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="flex min-h-[calc(100svh-72px)] scroll-mt-24 flex-col justify-between bg-canvas px-6 sm:px-10 lg:min-h-screen lg:scroll-mt-0 lg:px-16 xl:px-20"
    >
      {/* Quiet top meta line */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted lg:pt-9">
        <span>00 / SYSTEMS DOSSIER — {PROFILE.edition}</span>
        <span>GTA, ON · LAKEHEAD CS</span>
      </div>

      {/* Open centered 12-col sculptural spread */}
      <div className="my-auto grid grid-cols-1 items-center gap-12 py-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="hero-fade-up font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
            {PROFILE.name}
          </p>

          <h1
            id="hero-heading"
            className="mt-5 font-display text-[50px] font-bold leading-[0.94] tracking-[-0.04em] text-ink sm:text-[68px] xl:text-[84px]"
          >
            <span className="block overflow-hidden pb-1">
              <span className="curtain-line curtain-delay-1">
                Practical systems
              </span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="curtain-line curtain-delay-2">
                built to hold up<span className="text-accent">.</span>
              </span>
            </span>
          </h1>

          <p className="hero-fade-up curtain-delay-3 mt-7 max-w-lg text-[16px] leading-[1.65] text-ink-muted">
            Full-stack SaaS, backend middleware, and enterprise IT automation. A
            curated dossier of shipped systems and redacted engineering work.
          </p>

          <div className="hero-fade-up curtain-delay-4 mt-10 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExploreWork}
              className="group inline-flex items-center gap-2.5 bg-ink px-6 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-canvas transition-opacity duration-150 hover:opacity-85"
            >
              <span>01 / Explore Work</span>
              <ArrowDown
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </button>

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 border border-white/20 px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink transition-colors duration-150 hover:border-white/50"
            >
              <span>Resume PDF</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <button
              type="button"
              onClick={onOpenSearch}
              className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-dim transition-colors hover:text-ink"
              aria-label="Open command filter"
            >
              ⌘K
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <HeroInstrument />
        </div>
      </div>

      {/* Quiet bottom affiliation hairline */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 py-5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-dim">
        <span>PCL CONSTRUCTORS · NWMO · LOBLAW · KANTO</span>
        <button
          type="button"
          onClick={onExploreWork}
          className="inline-flex items-center gap-1.5 text-ink-muted transition-colors hover:text-ink"
        >
          <span>Scroll</span>
          <ArrowDown className="h-3 w-3" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
