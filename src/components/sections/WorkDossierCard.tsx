"use client";

import { useState } from "react";
import { ArrowUpRight, Lock } from "lucide-react";
import type { WorkItem, WorkStatus } from "@/data/portfolio";
import { SystemFlowStrip } from "@/components/sections/SystemFlowStrip";
import { useMotionPreference } from "@/components/providers/MotionPreferenceProvider";
import { cn } from "@/lib/utils";

interface WorkDossierCardProps {
  work: WorkItem;
}

type CardTab = "overview" | "flow";

function getStatusBadgeClass(status: WorkStatus) {
  switch (status) {
    case "LIVE":
      return "border-pine bg-pine-soft text-pine";
    case "BUILD":
      return "border-amber bg-amber-soft text-amber";
    case "CASE STUDY":
      return "border-amber bg-amber-soft text-amber";
    case "ARCHIVED":
      return "border-ink/30 bg-surface-alt text-ink-muted";
  }
}

export function WorkDossierCard({ work }: WorkDossierCardProps) {
  const [tab, setTab] = useState<CardTab>("overview");
  const { reduceMotion } = useMotionPreference();
  const overviewPanelId = `panel-${work.id}-overview`;
  const flowPanelId = `panel-${work.id}-flow`;
  const overviewTabId = `tab-${work.id}-overview`;
  const flowTabId = `tab-${work.id}-flow`;

  return (
    <article
      id={`work-${work.id}`}
      className={cn(
        "group relative scroll-mt-28 overflow-hidden rounded-[2px] border bg-surface lg:scroll-mt-14",
        work.status === "ARCHIVED" ? "border-ink/20 bg-surface/90" : "border-ink/25"
      )}
    >
      {/* Top hover drawing hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-[2px] w-full origin-left scale-x-0 bg-pine transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
      />

      {/* BAND 1: Zero-padded index + domain tag + status badge */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule px-5 py-3">
        <div className="flex min-w-0 flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em]">
          <span className="font-semibold tabular-nums text-ink">{work.index}</span>
          <span aria-hidden="true" className="text-rule">
            —
          </span>
          <span className="text-ink-muted">{work.domainTag}</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {work.isRedacted && (
            <span className="inline-flex items-center gap-1 rounded-[2px] border border-ink/25 bg-paper px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-ink-muted">
              <Lock className="h-2.5 w-2.5" aria-hidden="true" />
              <span>Redacted</span>
            </span>
          )}
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-[2px] border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em]",
              getStatusBadgeClass(work.status)
            )}
          >
            {work.status === "LIVE" && (
              <span
                aria-hidden="true"
                className={cn(
                  "h-1.5 w-1.5 bg-pine",
                  !reduceMotion && "signal-blink"
                )}
              />
            )}
            <span>{work.status}</span>
          </span>
        </div>
      </div>

      {/* BAND 2: Title, one-line thesis, stack pills, gliding Overview / System Flow toggle */}
      <div className="border-b border-rule px-5 py-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-[30px] font-normal leading-[1.08] tracking-[-0.015em] text-ink sm:text-[34px]">
              {work.title}
            </h3>
            <p className="mt-2 max-w-3xl text-[14px] leading-[1.6] text-ink-muted sm:text-[15px]">
              {work.thesis}
            </p>
          </div>

          {/* Gliding segmented Overview / System Flow toggle */}
          <div
            role="tablist"
            aria-label={`${work.title} view mode`}
            className="relative grid w-[224px] shrink-0 grid-cols-2 self-start rounded-[2px] border border-ink/25 bg-paper p-0.5"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-[2px] bg-ink transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                transform:
                  tab === "overview"
                    ? "translate3d(0%, 0, 0)"
                    : "translate3d(100%, 0, 0)",
              }}
            />
            <button
              id={overviewTabId}
              type="button"
              role="tab"
              aria-selected={tab === "overview"}
              aria-controls={overviewPanelId}
              onClick={() => setTab("overview")}
              className={cn(
                "relative z-10 rounded-[2px] px-2.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.07em] transition-colors duration-200",
                tab === "overview" ? "text-paper" : "text-ink-muted hover:text-ink"
              )}
            >
              Overview
            </button>
            <button
              id={flowTabId}
              type="button"
              role="tab"
              aria-selected={tab === "flow"}
              aria-controls={flowPanelId}
              onClick={() => setTab("flow")}
              className={cn(
                "relative z-10 inline-flex items-center justify-center gap-1.5 rounded-[2px] px-2 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.07em] transition-colors duration-200",
                tab === "flow" ? "text-paper" : "text-ink-muted hover:text-ink"
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "h-1.5 w-1.5",
                  tab === "flow" ? "bg-[#34d399]" : "bg-pine",
                  !reduceMotion && "signal-blink"
                )}
              />
              <span>System Flow</span>
            </button>
          </div>
        </div>

        <ul
          aria-label={`${work.title} technology stack`}
          className="mt-4 flex flex-wrap gap-1.5"
        >
          {work.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-[2px] border border-rule bg-paper px-2 py-0.5 font-mono text-[10px] text-ink-muted"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-5 border-t border-rule/80 pt-4">
          {tab === "overview" ? (
            <div
              id={overviewPanelId}
              role="tabpanel"
              aria-labelledby={overviewTabId}
              className="panel-fade space-y-3"
            >
              <p className="max-w-3xl text-[14px] leading-[1.68] text-ink/90">
                {work.overview}
              </p>
              {work.statusNote && (
                <div
                  className={cn(
                    "border-l-2 bg-paper px-3.5 py-2.5 text-[12px] leading-[1.55] text-ink-muted",
                    work.id === "kanto"
                      ? "border-l-amber"
                      : work.status === "ARCHIVED"
                      ? "border-l-ink/40"
                      : "border-l-pine"
                  )}
                >
                  {work.statusNote}
                </div>
              )}
            </div>
          ) : (
            <div
              id={flowPanelId}
              role="tabpanel"
              aria-labelledby={flowTabId}
              className="panel-fade"
            >
              <SystemFlowStrip
                nodes={work.systemFlow}
                caption={work.flowCaption}
              />
            </div>
          )}
        </div>
      </div>

      {/* BAND 3: Concrete engineering highlights + links */}
      <div className="bg-paper/60 px-5 py-4">
        <ul className="space-y-2">
          {work.highlights.map((highlight, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 text-[13px] leading-[1.55] text-ink/90"
            >
              <span className="mt-0.5 shrink-0 font-mono text-[10px] font-semibold tabular-nums text-pine">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-rule pt-3.5">
          {work.links.map((link) =>
            link.href ? (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="group/link inline-flex items-center gap-1.5 rounded-[2px] border border-ink bg-surface px-3 py-1.5 font-mono text-[11px] font-medium text-ink transition-colors duration-150 hover:border-pine hover:bg-pine hover:text-white"
              >
                <span>{link.label}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            ) : (
              <span
                key={link.label}
                title={link.placeholderSlot}
                className="inline-flex items-center gap-1.5 rounded-[2px] border border-dashed border-ink/25 bg-surface px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.06em] text-ink-muted"
              >
                <span>{link.label}</span>
              </span>
            )
          )}
        </div>
      </div>
    </article>
  );
}
