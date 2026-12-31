"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";
import { CONTACT_CHANNELS, PROFILE } from "@/data/portfolio";
import { useMotionPreference } from "@/components/providers/MotionPreferenceProvider";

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
      className="scroll-mt-24 border-t border-white/15 bg-canvas px-6 pt-20 pb-10 sm:px-10 lg:scroll-mt-0 lg:px-16 lg:pt-28 xl:px-20"
    >
      <div className="max-w-6xl">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-accent">
          04 / Contact
        </p>

        <h2
          id="contact-heading"
          className="mt-4 max-w-4xl font-display text-[44px] font-bold leading-[0.98] tracking-[-0.035em] text-ink sm:text-[62px] lg:text-[74px]"
        >
          Let&apos;s build something worth running
          <span className="text-accent">.</span>
        </h2>

        <div className="mt-8 flex flex-wrap items-center gap-6">
          <a
            href={`mailto:${PROFILE.email}`}
            className="group inline-flex items-center gap-2 font-display text-[22px] font-medium text-ink underline decoration-white/25 underline-offset-8 transition-colors hover:text-accent hover:decoration-accent sm:text-[26px]"
          >
            <span>{PROFILE.email}</span>
            <ArrowUpRight
              className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* Open 4-column hairline channel row */}
        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-white/10 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {CONTACT_CHANNELS.map((channel) => (
            <a
              key={channel.index}
              href={channel.href}
              target={channel.external ? "_blank" : undefined}
              rel={channel.external ? "noopener noreferrer" : undefined}
              className="group flex flex-col gap-2"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-dim">
                {channel.index} / {channel.label}
              </span>
              <span className="inline-flex items-center gap-1.5 font-display text-[15px] font-medium text-ink transition-colors group-hover:text-accent">
                <span className="break-all">{channel.value}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0 text-ink-dim transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                  aria-hidden="true"
                />
              </span>
            </a>
          ))}
        </div>

        {/* Quiet single-line colophon */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-dim sm:flex-row sm:items-center">
          <p>
            &copy; {year} {PROFILE.name} · {PROFILE.handle}
          </p>

          <div className="flex items-center gap-6">
            <button
              type="button"
              role="switch"
              aria-checked={reduceMotion}
              onClick={toggleReduceMotion}
              className="transition-colors hover:text-ink"
            >
              Reduce motion: {reduceMotion ? "ON" : "OFF"}
            </button>

            <button
              type="button"
              onClick={onBackToTop}
              className="inline-flex items-center gap-1 text-ink-muted transition-colors hover:text-ink"
            >
              <span>00</span>
              <ArrowUp className="h-3 w-3" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
