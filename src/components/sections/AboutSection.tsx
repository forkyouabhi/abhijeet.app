import { CAPABILITY_ROWS, EDUCATION, PROFILE } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { DrawRule } from "@/components/ui/DrawRule";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-28 border-b border-ink/20 bg-paper px-5 py-12 sm:px-8 sm:py-16 lg:scroll-mt-10 lg:px-12 lg:py-20"
    >
      <div className="mx-auto max-w-5xl">
        {/* Section header */}
        <div className="pb-5">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-pine">
            03 / About
          </p>
          <h2
            id="about-heading"
            className="mt-2 font-display text-[38px] font-normal leading-[1.05] tracking-[-0.02em] text-ink sm:text-[48px]"
          >
            Systems-focused <em className="italic">engineering.</em>
          </h2>
        </div>
        <DrawRule tone="ink" />

        {/* Concise biography */}
        <Reveal className="mt-7 max-w-3xl space-y-4">
          <p className="font-display text-[26px] font-normal leading-[1.3] text-ink sm:text-[30px]">
            {PROFILE.aboutLead}
          </p>
          <p className="text-[14.5px] leading-[1.7] text-ink-muted">
            {PROFILE.aboutBody}
          </p>
        </Reveal>

        {/* Two-column flat hairline spec grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Education Dossier */}
          <Reveal className="rounded-[2px] border border-ink/25 bg-surface lg:col-span-5">
            <div className="flex items-center justify-between border-b border-rule px-5 py-3">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                Education
              </span>
              <span className="rounded-[2px] border border-pine bg-pine-soft px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.08em] text-pine">
                {EDUCATION.graduation}
              </span>
            </div>

            <div className="px-5 py-5">
              <h3 className="font-display text-[28px] font-normal leading-tight text-ink">
                {EDUCATION.institution}
              </h3>
              <p className="mt-1 text-[14px] font-medium text-ink/90">
                {EDUCATION.degree}
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-ink-muted">
                {EDUCATION.focus} · {EDUCATION.location}
              </p>

              <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-rule pt-4 font-mono text-[11px]">
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                    Period
                  </dt>
                  <dd className="mt-0.5 font-medium tabular-nums text-ink">
                    {EDUCATION.period}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                    Standing
                  </dt>
                  <dd className="mt-0.5 font-medium text-ink">
                    {EDUCATION.distinction}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 border-t border-rule pt-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                  Core Coursework
                </p>
                <ul className="mt-2.5 flex flex-wrap gap-1.5">
                  {EDUCATION.coursework.map((course) => (
                    <li
                      key={course}
                      className="rounded-[2px] border border-rule bg-paper px-2 py-0.5 font-mono text-[10px] text-ink-muted"
                    >
                      {course}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* Systems & Stack index */}
          <Reveal
            delayMs={90}
            className="rounded-[2px] border border-ink/25 bg-surface lg:col-span-7"
          >
            <div className="flex items-center justify-between border-b border-rule px-5 py-3">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                Core Capabilities
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted">
                04 Domains
              </span>
            </div>

            <div className="divide-y divide-rule">
              {CAPABILITY_ROWS.map((row) => (
                <div key={row.index} className="px-5 py-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="flex items-baseline gap-2.5 font-sans text-[14.5px] font-semibold text-ink">
                      <span className="font-mono text-[10px] font-semibold tabular-nums text-pine">
                        {row.index}
                      </span>
                      <span>{row.label}</span>
                    </h3>
                    <span className="text-[12px] text-ink-muted">
                      {row.summary}
                    </span>
                  </div>
                  <ul className="mt-2.5 flex flex-wrap gap-1.5">
                    {row.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-[2px] border border-rule bg-paper px-2 py-0.5 font-mono text-[10px] text-ink"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
