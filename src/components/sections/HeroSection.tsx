import { ArrowDown, ArrowUpRight, Search } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { HeroInstrument } from "@/components/sections/HeroInstrument";
import { TelemetryTicker } from "@/components/sections/TelemetryTicker";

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
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="scroll-mt-28 border-b border-ink/20 bg-paper lg:scroll-mt-0"
    >
      {/* Top dossier metadata hairline bar */}
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-rule px-5 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted sm:px-8 lg:px-12">
        <span>
          00 / {PROFILE.dossierTag} — {PROFILE.edition}
        </span>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <span>{PROFILE.name}</span>
          <span className="hidden text-rule sm:inline">|</span>
          <span>Lakehead CS · GTA, ON</span>
        </div>
      </div>

      {/* Main two-column editorial blueprint hero */}
      <div className="grid grid-cols-1 xl:grid-cols-12">
        {/* Left column: Instrument Serif masked curtain headline, thesis, CTAs */}
        <div className="flex flex-col justify-between px-5 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16 xl:col-span-6 xl:border-r xl:border-ink/20">
          <div>
            <p className="hero-fade-up font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-pine">
              {PROFILE.title}
            </p>

            <h1
              id="hero-heading"
              className="mt-5 font-display text-[52px] font-normal leading-[0.98] tracking-[-0.02em] text-ink sm:text-[66px] lg:text-[74px]"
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

            <p className="hero-fade-up curtain-delay-3 mt-6 max-w-lg text-[15px] leading-[1.68] text-ink-muted">
              {PROFILE.heroThesis}
            </p>
          </div>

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

        {/* Right column: Original Interactive Systems Schematic Instrument */}
        <div className="border-t border-ink/20 bg-surface p-5 sm:p-8 xl:col-span-6 xl:flex xl:flex-col xl:justify-center xl:border-t-0 xl:p-10">
          <HeroInstrument
            onJumpToWork={onJumpToWork}
            scrollProgress={scrollProgress}
          />
        </div>
      </div>

      {/* Bottom 3-column summary hairline strip */}
      <div className="grid grid-cols-1 divide-y divide-rule border-t border-ink/20 bg-surface sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {PROFILE.heroSummaryStrip.map((item) => (
          <div key={item.label} className="px-5 py-4 sm:px-8 lg:px-10">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              {item.label}
            </p>
            <p className="mt-1 font-display text-[22px] font-normal leading-tight text-ink">
              {"href" in item && item.href ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 hover:text-pine"
                >
                  <span>{item.value}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              ) : (
                item.value
              )}
            </p>
            <p className="mt-0.5 font-mono text-[11px] text-ink-muted">
              {item.detail}
            </p>
          </div>
        ))}
      </div>

      {/* Kinetic telemetry ticker strip */}
      <TelemetryTicker />
    </section>
  );
}
