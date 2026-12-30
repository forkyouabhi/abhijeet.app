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
        <div className="pb-5">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-pine">
            03 / About
          </p>
        </div>
        <DrawRule tone="ink" />

        {/* Asymmetric Manifesto + Dark Foundations Monolith */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left editorial manifesto & lab anecdotes */}
          <Reveal className="space-y-8 lg:col-span-7">
            <div>
              <h2
                id="about-heading"
                className="font-display text-[44px] font-normal leading-[1.0] tracking-[-0.02em] text-ink sm:text-[58px]"
              >
                <span className="block">{PROFILE.manifestoLine1}</span>
                <span className="block italic text-ink-muted">
                  {PROFILE.manifestoLine2}
                </span>
              </h2>

              <div className="mt-6 max-w-xl space-y-4">
                <p className="text-[15.5px] leading-[1.68] text-ink">
                  {PROFILE.aboutLead}
                </p>
                <p className="text-[14.5px] leading-[1.7] text-ink-muted">
                  {PROFILE.aboutBody}
                </p>
              </div>
            </div>

            {/* Sharp-cornered capability markers */}
            <div>
              <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                Working Domains &amp; Tools
              </p>
              <div className="flex flex-wrap gap-1.5">
                {CAPABILITY_ROWS.flatMap((row) => row.items).map((item) => (
                  <span
                    key={item}
                    className="rounded-[2px] border border-ink/20 bg-surface px-2.5 py-1 font-mono text-[10.5px] text-ink"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Off the clock / Lab & Hardware anecdotes */}
            <div className="border-t border-rule pt-6">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-pine">
                Off the Clock · Hardware &amp; Lab
              </p>
              <div className="mt-4 divide-y divide-rule border-b border-rule">
                {PROFILE.labNotes.map((note) => (
                  <div
                    key={note.index}
                    className="grid grid-cols-1 gap-1.5 py-3.5 sm:grid-cols-12 sm:gap-4"
                  >
                    <p className="font-mono text-[10.5px] font-semibold text-ink sm:col-span-4">
                      <span className="mr-2 text-pine">{note.index}</span>
                      {note.title}
                    </p>
                    <p className="text-[13px] leading-[1.58] text-ink-muted sm:col-span-8">
                      {note.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Right: Tall Inverted Obsidian Education & Principles Monolith */}
          <Reveal
            delayMs={90}
            className="relative overflow-hidden rounded-[2px] border border-ink bg-obsidian text-paper lg:col-span-5"
          >
            {/* Heavy 3px pine top rule */}
            <div aria-hidden="true" className="h-[3px] w-full bg-pine" />

            <div className="relative z-10 p-6 sm:p-7">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#34d399]">
                Learning, Always.
              </p>

              <div className="mt-5 border-b border-paper/15 pb-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-paper/55">
                  {EDUCATION.period} · {EDUCATION.location}
                </p>
                <h3 className="mt-2 font-display text-[32px] font-normal leading-tight text-paper">
                  {EDUCATION.institution}
                </h3>
                <p className="mt-1 text-[14px] font-medium text-paper/90">
                  {EDUCATION.degree}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-paper/60">
                  {EDUCATION.focus} · {EDUCATION.distinction}
                </p>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {EDUCATION.coursework.map((course) => (
                    <li
                      key={course}
                      className="rounded-[2px] border border-paper/15 bg-paper/5 px-2 py-0.5 font-mono text-[9.5px] text-paper/75"
                    >
                      {course}
                    </li>
                  ))}
                </ul>
              </div>

              {/* 3 Engineering Principles */}
              <div className="mt-6 space-y-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#f59e0b]">
                  Operating Principles
                </p>
                {PROFILE.principles.map((p) => (
                  <div key={p.index} className="space-y-1">
                    <p className="font-sans text-[13.5px] font-semibold text-paper">
                      <span className="mr-2 font-mono text-[10px] text-[#34d399]">
                        {p.index}
                      </span>
                      {p.title}
                    </p>
                    <p className="text-[12.5px] leading-[1.55] text-paper/65">
                      {p.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Subtle dark-on-dark embossed monogram watermark */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-6 right-3 select-none font-display text-[140px] italic leading-none text-paper/[0.045]"
            >
              AS
            </span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
