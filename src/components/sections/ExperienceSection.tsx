import { ArrowUpRight } from "lucide-react";
import { EXPERIENCES, PROFILE } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { DrawRule } from "@/components/ui/DrawRule";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-28 border-b border-ink/20 bg-surface px-5 py-12 sm:px-8 sm:py-16 lg:scroll-mt-10 lg:px-12 lg:py-20"
    >
      <div className="mx-auto max-w-5xl">
        {/* Asymmetric Editorial Header with ascending geometric vignette */}
        <div className="flex flex-col justify-between gap-6 pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-pine">
              02 / Experience
            </p>
            <h2
              id="experience-heading"
              className="mt-2 font-display text-[42px] font-normal leading-[1.02] tracking-[-0.02em] text-ink sm:text-[56px]"
            >
              Experience,{" "}
              <em className="italic text-ink-muted">keeping systems running.</em>
            </h2>
          </div>

          <div className="flex items-end gap-5">
            <svg
              aria-hidden="true"
              width="72"
              height="48"
              viewBox="0 0 72 48"
              className="hidden sm:block"
            >
              <line x1="6" y1="42" x2="66" y2="8" stroke="#0F1513" strokeWidth="1" />
              <rect x="8" y="32" width="10" height="10" fill="#CBD3CF" />
              <rect x="30" y="19" width="12" height="12" fill="#0B6E4F" />
              <rect x="52" y="4" width="14" height="14" fill="#0F1513" />
              <rect x="57" y="9" width="4" height="4" fill="#C46A08" />
            </svg>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex shrink-0 items-center gap-1.5 rounded-[2px] border border-ink bg-paper px-3.5 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-ink transition-colors duration-150 hover:border-pine hover:bg-pine hover:text-white"
            >
              <span>Resume PDF</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
        <DrawRule tone="ink" />

        {/* Anti-resume asymmetric 2-column editorial rail */}
        <div className="divide-y divide-rule border-b border-rule">
          {EXPERIENCES.map((entry, idx) => (
            <Reveal key={entry.id} delayMs={Math.min(idx * 55, 200)}>
              <article className="group relative grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:gap-8 md:py-10">
                {/* Expanding left pine hover rule */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-[3px] origin-top scale-y-0 bg-pine transition-transform duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
                />

                {/* Left rail: generous negative space, period + location only */}
                <div className="transition-transform duration-200 group-hover:translate-x-1 md:col-span-3 md:pl-3">
                  <p className="font-mono text-[12px] font-semibold tabular-nums text-ink">
                    {entry.period}
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted">
                    {entry.index} · {entry.location}
                  </p>
                </div>

                {/* Right editorial block: eyebrow -> headline -> 2-line narrative -> 3 bold KPI callouts */}
                <div className="md:col-span-9">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-pine">
                    {entry.eyebrow}
                  </p>

                  <div className="mt-1.5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="font-display text-[30px] font-normal leading-[1.08] text-ink sm:text-[34px]">
                      {entry.organization}
                    </h3>
                    <span className="text-[14px] font-medium text-ink-muted">
                      {entry.role}
                    </span>
                  </div>

                  <p className="mt-3 max-w-2xl text-[14.5px] leading-[1.68] text-ink/85">
                    {entry.summary}
                  </p>

                  {/* 3 Oversized Editorial KPI / Fact Callouts */}
                  <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
                    {entry.kpis.map((kpi) => (
                      <div key={kpi.label}>
                        <dd className="font-display text-[28px] font-normal leading-none tracking-[-0.015em] tabular-nums text-ink sm:text-[32px]">
                          {kpi.value}
                        </dd>
                        <dt className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted">
                          {kpi.label}
                        </dt>
                      </div>
                    ))}
                  </dl>

                  {entry.metaNote && (
                    <p className="mt-4 inline-block rounded-[2px] border border-amber/50 bg-amber-soft px-2.5 py-1 font-mono text-[10px] font-medium text-amber">
                      {entry.metaNote}
                    </p>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted">
          PROVENANCE // Role dates and NWMO logged hours come directly from co-op records; internal enterprise schemas and queue names remain redacted.
        </p>
      </div>
    </section>
  );
}
