"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";
import { CONTACT_CHANNELS, PROFILE } from "@/data/portfolio";
import { useMotionPreference } from "@/components/providers/MotionPreferenceProvider";
import { DrawRule } from "@/components/ui/DrawRule";

interface ContactSectionProps {
  onBackToTop: () => void;
}

export function ContactSection({ onBackToTop }: ContactSectionProps) {
  const { reduceMotion, toggleReduceMotion } = useMotionPreference();
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-28 bg-surface px-5 pt-14 sm:px-8 sm:pt-20 lg:scroll-mt-10 lg:px-12 lg:pt-24"
    >
      <div className="mx-auto max-w-5xl">
        {/* Monumental Closing Spread */}
        <div className="grid grid-cols-1 items-end gap-8 pb-8 md:grid-cols-12">
          <div className="md:col-span-9">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-pine">
              04 / Contact
            </p>
            <h2
              id="contact-heading"
              className="mt-3 font-display text-[48px] font-normal leading-[0.98] tracking-[-0.02em] text-ink sm:text-[64px]"
            >
              Let&apos;s build something{" "}
              <em className="italic text-pine">worth running.</em>
            </h2>
            <p className="mt-4 max-w-lg text-[14.5px] leading-[1.65] text-ink-muted">
              Open to backend, full-stack, and enterprise IT engineering
              conversations—or technical notes on Kanto and systems design.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="group inline-flex items-center gap-2 rounded-[2px] border border-pine bg-pine px-5 py-3 font-mono text-[11.5px] font-semibold tracking-[0.06em] text-white hover:opacity-90"
              >
                <span>{PROFILE.email}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-[2px] border border-ink bg-paper px-5 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-ink hover:bg-ink hover:text-paper"
              >
                <span>Resume PDF</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Minimal closing geometric mark */}
          <div className="hidden justify-end md:col-span-3 md:flex">
            <svg
              aria-hidden="true"
              width="124"
              height="124"
              viewBox="0 0 124 124"
            >
              <circle cx="62" cy="62" r="56" fill="none" stroke="#0F1513" strokeWidth="1" />
              <circle cx="62" cy="62" r="38" fill="none" stroke="#0B6E4F" strokeWidth="1" strokeDasharray="6 6" />
              <rect x="48" y="48" width="28" height="28" fill="#0F1513" />
              <rect x="70" y="34" width="14" height="14" fill="#C46A08" />
              <line x1="6" y1="62" x2="118" y2="62" stroke="#CBD3CF" strokeWidth="1" />
            </svg>
          </div>
        </div>

        <DrawRule tone="ink" />

        {/* Compact 4-cell Swiss hairline correspondence grid */}
        <div className="mt-7 grid grid-cols-1 divide-y divide-ink/20 rounded-[2px] border border-ink/25 bg-paper sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
          {CONTACT_CHANNELS.map((channel, idx) => (
            <a
              key={channel.index}
              href={channel.href}
              target={channel.external ? "_blank" : undefined}
              rel={channel.external ? "noopener noreferrer" : undefined}
              className={[
                "group relative flex flex-col justify-between gap-4 overflow-hidden p-5 transition-colors duration-150 hover:bg-surface",
                idx % 2 === 1 ? "sm:border-l sm:border-ink/20" : "",
                idx >= 2 ? "sm:border-t sm:border-ink/20 lg:border-t-0" : "",
                idx > 0 ? "lg:border-l lg:border-ink/20" : "",
              ].join(" ")}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                  {channel.index} / {channel.label}
                </span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-pine"
                  aria-hidden="true"
                />
              </div>
              <span className="break-all font-sans text-[15px] font-semibold text-ink transition-colors duration-150 group-hover:text-pine">
                {channel.value}
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-pine transition-transform duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
              />
            </a>
          ))}
        </div>

        {/* Colophon bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-rule py-6 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted sm:flex-row sm:items-center">
          <p>
            &copy; {year} {PROFILE.name} · {PROFILE.handle} · {PROFILE.location}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              role="switch"
              aria-checked={reduceMotion}
              onClick={toggleReduceMotion}
              className="text-ink-muted underline-offset-4 hover:text-ink hover:underline"
            >
              Reduce motion: {reduceMotion ? "ON" : "OFF"}
            </button>

            <button
              type="button"
              onClick={onBackToTop}
              className="group inline-flex items-center gap-1 font-semibold text-ink hover:text-pine"
            >
              <span>00</span>
              <ArrowUp
                className="h-3 w-3 transition-transform duration-200 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
