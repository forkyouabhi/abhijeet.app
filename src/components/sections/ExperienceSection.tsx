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
        {/* Section header */}
        <div className="flex flex-col justify-between gap-4 pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-pine">
              02 / Experience
            </p>
            <h2
              id="experience-heading"
              className="mt-2 font-display text-[38px] font-normal leading-[1.05] tracking-[-0.02em] text-ink sm:text-[48px]"
            >
              Timeline &amp; <em className="italic">roles.</em>
            </h2>
          </div>

          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex shrink-0 items-center gap-1.5 self-start rounded-[2px] border border-ink bg-paper px-3.5 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-ink transition-colors duration-150 hover:border-pine hover:bg-pine hover:text-white sm:self-auto"
          >
            <span>Resume PDF</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
        <DrawRule tone="ink" />

        {/* Column labels (desktop) */}
        <div
          aria-hidden="true"
          className="hidden grid-cols-12 gap-6 border-b border-rule py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted md:grid"
        >
          <span className="col-span-3">Index / Term</span>
          <span className="col-span-4">Organization &amp; Role</span>
          <span className="col-span-5">Scope &amp; Stack</span>
        </div>

        {/* Typographic index rows */}
        <div className="divide-y divide-rule border-b border-rule">
          {EXPERIENCES.map((entry, idx) => (
            <Reveal key={entry.id} delayMs={Math.min(idx * 55, 220)}>
              <article className="group relative grid grid-cols-1 gap-4 py-6 pl-0 transition-colors duration-150 md:grid-cols-12 md:gap-6 md:hover:bg-paper/40">
                {/* Expanding left pine hover rule */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-[3px] origin-top scale-y-0 bg-pine transition-transform duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
                />

                {/* Col 1: Index + Period */}
                <div className="transition-transform duration-200 group-hover:translate-x-1 md:col-span-3 md:pl-3">
                  <div className="flex items-center gap-2 font-mono text-[11px] tabular-nums">
                    <span className="font-semibold text-pine">
                      {entry.index}
                    </span>
                    <span aria-hidden="true" className="text-rule">
                      /
                    </span>
                    <span className="text-ink">{entry.period}</span>
                  </div>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.06em] text-ink-muted">
                    {entry.location}
                  </p>
                </div>

                {/* Col 2: Organization + Role + optional metaNote */}
                <div className="md:col-span-4">
                  <h3 className="font-display text-[25px] font-normal leading-tight text-ink">
                    {entry.organization}
                  </h3>
                  <p className="mt-1 text-[13px] font-medium text-ink-muted">
                    {entry.role}
                  </p>
                  {entry.metaNote && (
                    <p className="mt-2 inline-block rounded-[2px] border border-amber/50 bg-amber-soft px-2 py-0.5 font-mono text-[10px] font-medium text-amber">
                      {entry.metaNote}
                    </p>
                  )}
                </div>

                {/* Col 3: Summary + Tags */}
                <div className="md:col-span-5 md:pr-2">
                  <p className="text-[13.5px] leading-[1.6] text-ink/90">
                    {entry.summary}
                  </p>
                  <ul
                    aria-label={`${entry.organization} tags`}
                    className="mt-3 flex flex-wrap gap-1.5"
                  >
                    {entry.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-[2px] border border-rule bg-paper px-2 py-0.5 font-mono text-[10px] text-ink-muted"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
