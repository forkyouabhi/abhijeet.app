"use client";

import { useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import type { WorkItem, WorkStatus } from "@/data/portfolio";
import { SystemFlowStrip } from "@/components/sections/SystemFlowStrip";
import { KantoSpecimen } from "@/components/sections/KantoSpecimen";
import { ZiaRoutingSpecimen } from "@/components/sections/ZiaRoutingSpecimen";
import { useMotionPreference } from "@/components/providers/MotionPreferenceProvider";
import { cn } from "@/lib/utils";

interface WorkDossierCardProps {
  work: WorkItem;
  onOpenDossier: (work: WorkItem) => void;
}

type CardTab = "overview" | "flow" | "interactive";

function getStatusIndicator(status: WorkStatus, reduceMotion: boolean) {
  if (status === "LIVE") {
    return (
      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-accent">
        <span
          aria-hidden="true"
          className={cn(
            "inline-block h-1.5 w-1.5 bg-accent",
            !reduceMotion && "signal-blink"
          )}
        />
        <span>LIVE</span>
      </span>
    );
  }
  if (status === "ARCHIVED") {
    return (
      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-dim">
        ARCHIVED
      </span>
    );
  }
  return (
    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink">
      {status}
    </span>
  );
}

export function WorkDossierCard({ work, onOpenDossier }: WorkDossierCardProps) {
  const [tab, setTab] = useState<CardTab>("overview");
  const { reduceMotion } = useMotionPreference();

  const hasInteractiveTab =
    work.id === "kanto" || work.id === "sdp-auto-assign";
  const interactiveLabel =
    work.id === "kanto" ? "Interactive Probe" : "Routing Sim";

  return (
    <article
      id={`work-${work.id}`}
      className="scroll-mt-24 border-t border-white/15 py-12 lg:scroll-mt-10 lg:py-16"
    >
      {/* Band 1: Minimal metadata line */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.14em]">
          <span className="font-medium tabular-nums text-ink">{work.index}</span>
          <span aria-hidden="true" className="text-ink-dim">
            —
          </span>
          <span className="text-ink-muted">{work.domainTag}</span>
          {work.isRedacted && (
            <>
              <span aria-hidden="true" className="text-ink-dim">
                /
              </span>
              <span className="text-ink-dim">REDACTED</span>
            </>
          )}
        </div>

        {getStatusIndicator(work.status, reduceMotion)}
      </div>

      {/* Band 2: Open 12-col asymmetric spread */}
      <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left: Bold grotesque title, thesis, inline mono stack, links */}
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <h3 className="font-display text-[32px] font-bold leading-[1.06] tracking-[-0.03em] text-ink sm:text-[40px]">
              {work.title}
            </h3>
            <p className="mt-4 text-[15px] leading-[1.65] text-ink-muted">
              {work.thesis}
            </p>
            <p className="mt-5 font-mono text-[11px] leading-[1.7] text-ink-dim">
              {work.stack.join(" · ")}
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            {work.links.map((link) =>
              link.href ? (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className="group inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-ink underline decoration-white/25 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <span
                  key={link.label}
                  title={link.placeholderSlot}
                  className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-ink-dim"
                >
                  {link.label}
                </span>
              )
            )}

            <button
              type="button"
              onClick={() => onOpenDossier(work)}
              className="group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted transition-colors hover:text-ink"
            >
              <span>{work.status === "ARCHIVED" ? "Post-Mortem" : "Read Dossier"}</span>
              <Plus
                className="h-3.5 w-3.5 text-accent transition-transform duration-200 group-hover:rotate-90"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* Right: Bare underlined tab bar + spacious content */}
        <div className="lg:col-span-7">
          <div
            role="tablist"
            aria-label={`${work.title} view mode`}
            className="flex flex-wrap items-center gap-6 border-b border-white/10"
          >
            <button
              id={`tab-${work.id}-overview`}
              type="button"
              role="tab"
              aria-selected={tab === "overview"}
              aria-controls={`panel-${work.id}-overview`}
              onClick={() => setTab("overview")}
              className={cn(
                "-mb-px border-b pb-3 font-mono text-[10.5px] uppercase tracking-[0.12em] transition-colors",
                tab === "overview"
                  ? "border-accent text-ink"
                  : "border-transparent text-ink-muted hover:text-ink"
              )}
            >
              Overview
            </button>

            <button
              id={`tab-${work.id}-flow`}
              type="button"
              role="tab"
              aria-selected={tab === "flow"}
              aria-controls={`panel-${work.id}-flow`}
              onClick={() => setTab("flow")}
              className={cn(
                "-mb-px border-b pb-3 font-mono text-[10.5px] uppercase tracking-[0.12em] transition-colors",
                tab === "flow"
                  ? "border-accent text-ink"
                  : "border-transparent text-ink-muted hover:text-ink"
              )}
            >
              System Flow
            </button>

            {hasInteractiveTab && (
              <button
                id={`tab-${work.id}-interactive`}
                type="button"
                role="tab"
                aria-selected={tab === "interactive"}
                aria-controls={`panel-${work.id}-interactive`}
                onClick={() => setTab("interactive")}
                className={cn(
                  "-mb-px border-b pb-3 font-mono text-[10.5px] uppercase tracking-[0.12em] transition-colors",
                  tab === "interactive"
                    ? "border-accent text-ink"
                    : "border-transparent text-ink-muted hover:text-ink"
                )}
              >
                {interactiveLabel}
              </button>
            )}
          </div>

          <div className="pt-6">
            {tab === "overview" && (
              <div
                id={`panel-${work.id}-overview`}
                role="tabpanel"
                aria-labelledby={`tab-${work.id}-overview`}
                className="panel-fade space-y-4"
              >
                <p className="text-[15px] leading-[1.7] text-ink/88">
                  {work.overview}
                </p>
                {work.statusNote && (
                  <p className="border-l border-accent/70 pl-4 font-mono text-[11px] leading-[1.6] text-ink-muted">
                    {work.statusNote}
                  </p>
                )}
              </div>
            )}

            {tab === "flow" && (
              <div
                id={`panel-${work.id}-flow`}
                role="tabpanel"
                aria-labelledby={`tab-${work.id}-flow`}
                className="panel-fade"
              >
                <SystemFlowStrip
                  nodes={work.systemFlow}
                  caption={work.flowCaption}
                />
              </div>
            )}

            {tab === "interactive" && hasInteractiveTab && (
              <div
                id={`panel-${work.id}-interactive`}
                role="tabpanel"
                aria-labelledby={`tab-${work.id}-interactive`}
                className="panel-fade"
              >
                {work.id === "kanto" ? (
                  <KantoSpecimen />
                ) : (
                  <ZiaRoutingSpecimen />
                )}
                {work.honestyNote && (
                  <p className="mt-3 font-mono text-[10px] text-ink-dim">
                    {work.honestyNote}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Band 3: Open 3-column engineering highlights */}
      <ul className="mt-10 grid grid-cols-1 gap-6 border-t border-white/10 pt-6 md:grid-cols-3">
        {work.highlights.map((highlight, idx) => (
          <li key={idx} className="space-y-2">
            <span className="font-mono text-[10px] font-medium tabular-nums text-accent">
              {String(idx + 1).padStart(2, "0")}
            </span>
            <p className="text-[13px] leading-[1.6] text-ink-muted">
              {highlight}
            </p>
          </li>
        ))}
      </ul>
    </article>
  );
}
