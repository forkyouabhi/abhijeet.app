import { ArrowUpRight } from "lucide-react";
import { EXPERIENCES, PROFILE } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { DrawRule } from "@/components/ui/DrawRule";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-24 border-t border-white/15 bg-canvas px-6 py-20 sm:px-10 lg:scroll-mt-0 lg:px-16 lg:py-28 xl:px-20"
    >
      <div className="max-w-6xl">
        <div className="flex flex-col justify-between gap-6 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-accent">
              02 / Experience
            </p>
            <h2
              id="experience-heading"
              className="mt-3 font-display text-[36px] font-bold leading-[1.04] tracking-[-0.03em] text-ink sm:text-[48px]"
            >
              Timeline<span className="text-accent">.</span>
            </h2>
          </div>

          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex shrink-0 items-center gap-1.5 self-start font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted transition-colors hover:text-ink md:self-auto"
          >
            <span>Resume PDF</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        <DrawRule tone="strong" />

        <div className="divide-y divide-white/10 border-b border-white/10">
          {EXPERIENCES.map((entry, idx) => (
            <Reveal key={entry.id} delayMs={Math.min(idx * 45, 180)}>
              <article className="group grid grid-cols-1 gap-4 py-9 md:grid-cols-12 md:gap-8 md:py-11">
                {/* Left quiet rail */}
                <div className="md:col-span-3">
                  <p className="font-mono text-[11.5px] tabular-nums text-ink">
                    {entry.period}
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-dim">
                    {entry.location}
                  </p>
                </div>

                {/* Right open block */}
                <div className="md:col-span-9">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                    {entry.eyebrow}
                  </p>

                  <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="font-display text-[24px] font-bold tracking-[-0.02em] text-ink sm:text-[28px]">
                      {entry.organization}
                    </h3>
                    <span className="text-[14px] text-ink-muted">
                      {entry.role}
                    </span>
                  </div>

                  <p className="mt-3 max-w-2xl text-[14.5px] leading-[1.68] text-ink-muted">
                    {entry.summary}
                  </p>

                  {/* 3 clean tabular KPIs */}
                  <dl className="mt-6 grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-3">
                    {entry.kpis.map((kpi) => (
                      <div key={kpi.label}>
                        <dd className="font-display text-[22px] font-bold tracking-[-0.02em] tabular-nums text-ink sm:text-[26px]">
                          {kpi.value}
                        </dd>
                        <dt className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.1em] text-ink-dim">
                          {kpi.label}
                        </dt>
                      </div>
                    ))}
                  </dl>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
