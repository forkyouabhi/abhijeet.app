import { CAPABILITY_ROWS, EDUCATION, PROFILE } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { DrawRule } from "@/components/ui/DrawRule";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-24 border-t border-white/15 bg-canvas px-6 py-20 sm:px-10 lg:scroll-mt-0 lg:px-16 lg:py-28 xl:px-20"
    >
      <div className="max-w-6xl">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-accent">
          03 / About
        </p>

        {/* Massive two-tone manifesto */}
        <h2
          id="about-heading"
          className="mt-4 max-w-4xl font-display text-[38px] font-bold leading-[1.02] tracking-[-0.035em] sm:text-[54px] lg:text-[64px]"
        >
          <span className="block text-ink">{PROFILE.manifestoLine1}</span>
          <span className="block text-ink-dim">{PROFILE.manifestoLine2}</span>
        </h2>

        <DrawRule tone="strong" className="mt-10" />

        {/* Open 12-col split */}
        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-0">
          {/* Left: Story + Off the clock */}
          <Reveal className="space-y-10 lg:col-span-7 lg:pr-12">
            <div className="max-w-xl space-y-4">
              <p className="text-[16px] leading-[1.68] text-ink">
                {PROFILE.aboutLead}
              </p>
              <p className="text-[15px] leading-[1.7] text-ink-muted">
                {PROFILE.aboutBody}
              </p>
            </div>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                Off the Clock
              </p>
              <div className="mt-4 divide-y divide-white/10 border-t border-white/10">
                {PROFILE.labNotes.map((note) => (
                  <div
                    key={note.index}
                    className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-12 sm:gap-4"
                  >
                    <p className="font-display text-[14px] font-semibold text-ink sm:col-span-4">
                      <span className="mr-2 font-mono text-[10px] text-ink-dim">
                        {note.index}
                      </span>
                      {note.title}
                    </p>
                    <p className="text-[13.5px] leading-[1.6] text-ink-muted sm:col-span-8">
                      {note.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Right: Open Education & Capabilities */}
          <Reveal
            delayMs={80}
            className="space-y-10 lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-12"
          >
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                Education
              </p>
              <h3 className="mt-3 font-display text-[26px] font-bold tracking-[-0.02em] text-ink">
                {EDUCATION.institution}
              </h3>
              <p className="mt-1 text-[14.5px] text-ink-muted">
                {EDUCATION.degree} · {EDUCATION.focus}
              </p>
              <p className="mt-2 font-mono text-[11px] tabular-nums text-ink-dim">
                {EDUCATION.period} · {EDUCATION.distinction}
              </p>
            </div>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                Working Stack
              </p>
              <div className="mt-4 divide-y divide-white/10 border-t border-white/10">
                {CAPABILITY_ROWS.map((row) => (
                  <div key={row.index} className="py-3.5">
                    <p className="font-display text-[13.5px] font-semibold text-ink">
                      {row.label}
                    </p>
                    <p className="mt-1 font-mono text-[11px] leading-[1.6] text-ink-dim">
                      {row.items.join(" · ")}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
