"use client";

import { useState } from "react";
import { ArrowDown, ArrowUpRight, Pause, Play, Search } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { HeroInstrument } from "@/components/sections/HeroInstrument";
import { TelemetryTicker } from "@/components/sections/TelemetryTicker";
import { useMotionPreference } from "@/components/providers/MotionPreferenceProvider";
import { cn } from "@/lib/utils";

interface HeroSectionProps {
  onExploreWork: () => void;
  onOpenSearch: () => void;
  onJumpToWork: (workId: string) => void;
  scrollProgress: number;
}

export function HeroSection({
  onExploreWork,
  onOpenSearch,
  onJumpToWork,
  scrollProgress,
}: HeroSectionProps) {
  const { reduceMotion } = useMotionPreference();
  const [ambientPaused, setAmbientPaused] = useState(false);

  // Gentle scroll-scrubbed depth separation on hero visual (pure transform + opacity)
  const effectiveScroll = reduceMotion || ambientPaused ? 0 : Math.min(scrollProgress, 0.25) / 0.25;
  const instrumentTranslateY = Math.round(effectiveScroll * -18);
  const heroTextOpacity = Math.max(0.45, 1 - effectiveScroll * 0.45);

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className={cn(
        "flex min-h-[calc(100svh-88px)] scroll-mt-28 flex-col justify-between border-b border-ink/20 bg-paper lg:min-h-[calc(100svh-36px)] lg:scroll-mt-0",
        ambientPaused && "ambient-paused"
      )}
    >
      {/* Top dossier metadata hairline bar */}
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-rule px-5 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted sm:px-8 lg:px-12">
        <span className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className={cn(
              "inline-block h-1.5 w-1.5 bg-pine",
              !reduceMotion && !ambientPaused && "signal-blink"
            )}
          />
          <span>
            00 / {PROFILE.dossierTag} — {PROFILE.edition}
          </span>
        </span>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <span>{PROFILE.name}</span>
          <span className="hidden text-rule sm:inline">|</span>
          <span>Lakehead CS · GTA, ON</span>
        </div>
      </div>

      {/* Main exhibition-poster two-column spread */}
      <div className="grid flex-1 grid-cols-1 xl:grid-cols-12">
        {/* Left column: radical editorial restraint */}
        <div
          className="flex flex-col justify-center px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:col-span-6 xl:border-r xl:border-ink/20"
          style={
            reduceMotion
              ? undefined
              : {
                  opacity: heroTextOpacity,
                  transform: `translate3d(0, ${Math.round(effectiveScroll * 12)}px, 0)`,
                }
          }
        >
          <p className="hero-fade-up font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-pine">
            {PROFILE.title}
          </p>

          <h1
            id="hero-heading"
            className="mt-5 font-display text-[56px] font-normal leading-[0.95] tracking-[-0.02em] text-ink sm:text-[72px] lg:text-[80px]"
          >
            <span className="block overflow-hidden pb-1">
              <span className="curtain-line curtain-delay-1">
                Practical systems,
              </span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="curtain-line curtain-delay-2">
                built to{" "}
                <em className="italic text-pine">stay running.</em>
              </span>
            </span>
          </h1>

          <p className="hero-fade-up curtain-delay-3 mt-7 max-w-md text-[15.5px] leading-[1.68] text-ink-muted">
            {PROFILE.heroThesis}
          </p>

          <div className="hero-fade-up curtain-delay-4 mt-9 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onExploreWork}
              className="group inline-flex items-center gap-2 rounded-[2px] border border-pine bg-pine px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-white transition-opacity duration-150 hover:opacity-90"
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
              className="group inline-flex items-center gap-2 rounded-[2px] border border-ink bg-surface px-5 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-ink transition-colors duration-150 hover:bg-surface-alt"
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
              className="inline-flex items-center gap-2 rounded-[2px] border border-rule bg-paper px-3.5 py-3 font-mono text-[11px] text-ink-muted hover:border-ink hover:text-ink"
              aria-label="Open command filter"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ctrl/Cmd + K</span>
            </button>
          </div>
        </div>

        {/* Right column: Interactive Systems Schematic Instrument */}
        <div className="border-t border-ink/20 bg-surface p-5 sm:p-8 xl:col-span-6 xl:flex xl:flex-col xl:justify-center xl:border-t-0 xl:p-10">
          <div
            style={
              reduceMotion
                ? undefined
                : { transform: `translate3d(0, ${instrumentTranslateY}px, 0)` }
            }
            className="transition-transform duration-150 ease-out"
          >
            <HeroInstrument
              onJumpToWork={onJumpToWork}
              scrollProgress={ambientPaused ? 0 : scrollProgress}
            />
          </div>
        </div>
      </div>

      {/* Bottom monograph rail (Pause/Play, discipline stamp, scroll cue) */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink/20 bg-surface px-5 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted sm:px-8 lg:px-12">
          <button
            type="button"
            onClick={() => setAmbientPaused((prev) => !prev)}
            aria-pressed={ambientPaused}
            className="inline-flex items-center gap-1.5 rounded-[2px] border border-rule bg-paper px-2.5 py-1 text-[10px] text-ink hover:border-pine hover:text-pine"
          >
            {ambientPaused || reduceMotion ? (
              <>
                <Play className="h-3 w-3" aria-hidden="true" />
                <span>{reduceMotion ? "Motion Off" : "Play Ambient"}</span>
              </>
            ) : (
              <>
                <Pause className="h-3 w-3" aria-hidden="true" />
                <span>Pause Ambient</span>
              </>
            )}
          </button>

          <span className="hidden rounded-[2px] border border-rule bg-paper px-2.5 py-1 text-[10px] text-ink-muted sm:inline-block">
            {PROFILE.heroDisciplineTag}
          </span>

          <button
            type="button"
            onClick={onExploreWork}
            className="inline-flex items-center gap-1.5 text-ink hover:text-pine"
          >
            <span>Scroll to 01 Work</span>
            <ArrowDown className="h-3 w-3" aria-hidden="true" />
          </button>
        </div>

        <TelemetryTicker paused={ambientPaused} />
      </div>
    </section>
  );
}
