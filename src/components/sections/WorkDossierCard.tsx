"use client";

import { useState } from "react";
import { ArrowRight, ArrowUpRight, Lock, Plus } from "lucide-react";
import type { WorkItem, WorkStatus } from "@/data/portfolio";
import { SystemFlowStrip, type FlowTheme } from "@/components/sections/SystemFlowStrip";
import { KantoSpecimen } from "@/components/sections/KantoSpecimen";
import { ZiaRoutingSpecimen } from "@/components/sections/ZiaRoutingSpecimen";
import { useMotionPreference } from "@/components/providers/MotionPreferenceProvider";
import { cn } from "@/lib/utils";

interface WorkDossierCardProps {
  work: WorkItem;
  onOpenDossier: (work: WorkItem) => void;
  compact?: boolean;
}

type CardTab = "overview" | "flow";

function getBadgeStyle(status: WorkStatus, theme: FlowTheme) {
  if (theme === "dark") {
    return status === "LIVE"
      ? "border-[#34d399] bg-[#34d399]/15 text-[#a7f3d0]"
      : "border-[#f59e0b] bg-[#f59e0b]/15 text-[#fde68a]";
  }
  if (theme === "pine") {
    return "border-white/50 bg-white/15 text-white";
  }
  switch (status) {
    case "LIVE":
      return "border-pine bg-pine-soft text-pine";
    case "BUILD":
    case "CASE STUDY":
      return "border-amber bg-amber-soft text-amber";
    case "ARCHIVED":
      return "border-ink/35 bg-surface text-ink-muted";
  }
}

function SegmentedToggle({
  workId,
  workTitle,
  tab,
  setTab,
  theme,
  reduceMotion,
}: {
  workId: string;
  workTitle: string;
  tab: CardTab;
  setTab: (next: CardTab) => void;
  theme: FlowTheme;
  reduceMotion: boolean;
}) {
  const wrapperClass =
    theme === "dark"
      ? "border-paper/20 bg-paper/5"
      : theme === "pine"
      ? "border-white/30 bg-white/10"
      : "border-ink/25 bg-paper";
  const plateClass =
    theme === "dark"
      ? "bg-paper"
      : theme === "pine"
      ? "bg-white"
      : "bg-ink";
  const activeText =
    theme === "dark"
      ? "text-obsidian"
      : theme === "pine"
      ? "text-[#08533b]"
      : "text-paper";
  const inactiveText =
    theme === "dark"
      ? "text-paper/65 hover:text-paper"
      : theme === "pine"
      ? "text-white/80 hover:text-white"
      : "text-ink-muted hover:text-ink";

  return (
    <div
      role="tablist"
      aria-label={`${workTitle} view mode`}
      className={cn(
        "relative grid w-[216px] shrink-0 grid-cols-2 self-start rounded-[2px] border p-0.5",
        wrapperClass
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-[2px] transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]",
          plateClass
        )}
        style={{
          transform:
            tab === "overview"
              ? "translate3d(0%, 0, 0)"
              : "translate3d(100%, 0, 0)",
        }}
      />
      <button
        id={`tab-${workId}-overview`}
        type="button"
        role="tab"
        aria-selected={tab === "overview"}
        aria-controls={`panel-${workId}-overview`}
        onClick={() => setTab("overview")}
        className={cn(
          "relative z-10 rounded-[2px] px-2.5 py-1.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.07em] transition-colors duration-200",
          tab === "overview" ? activeText : inactiveText
        )}
      >
        Overview
      </button>
      <button
        id={`tab-${workId}-flow`}
        type="button"
        role="tab"
        aria-selected={tab === "flow"}
        aria-controls={`panel-${workId}-flow`}
        onClick={() => setTab("flow")}
        className={cn(
          "relative z-10 inline-flex items-center justify-center gap-1.5 rounded-[2px] px-2 py-1.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.07em] transition-colors duration-200",
          tab === "flow" ? activeText : inactiveText
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "h-1.5 w-1.5",
            tab === "flow"
              ? theme === "light"
                ? "bg-[#34d399]"
                : "bg-pine"
              : theme === "pine"
              ? "bg-[#fde68a]"
              : "bg-pine",
            !reduceMotion && "signal-blink"
          )}
        />
        <span>System Flow</span>
      </button>
    </div>
  );
}

export function WorkDossierCard({
  work,
  onOpenDossier,
  compact = false,
}: WorkDossierCardProps) {
  const [tab, setTab] = useState<CardTab>("overview");
  const { reduceMotion } = useMotionPreference();

  const isMonolith = work.layoutVariant === "monolith";
  const isPine = work.layoutVariant === "poster-pine";
  const isArchive = work.layoutVariant === "poster-archive";
  const isRedactedSpec = work.layoutVariant === "redacted-spec";
  const isFlagship = work.layoutVariant === "flagship";

  const theme: FlowTheme = isMonolith ? "dark" : isPine ? "pine" : "light";

  const articleSurface = isMonolith
    ? "border-ink bg-obsidian text-paper"
    : isPine
    ? "border-ink bg-pine text-white"
    : isArchive
    ? "border-ink bg-surface-alt text-ink"
    : "border-ink/25 bg-surface text-ink";

  const borderRule = isMonolith
    ? "border-paper/15"
    : isPine
    ? "border-white/20"
    : "border-rule";

  const mutedText = isMonolith
    ? "text-paper/68"
    : isPine
    ? "text-white/80"
    : "text-ink-muted";

  const bodyText = isMonolith
    ? "text-paper/85"
    : isPine
    ? "text-white/92"
    : "text-ink/90";

  const tagClass = isMonolith
    ? "border-paper/15 bg-paper/5 text-paper/75"
    : isPine
    ? "border-white/25 bg-white/10 text-white/90"
    : "border-rule bg-paper text-ink-muted";

  const dossierBtnClass = isMonolith
    ? "border-paper/35 bg-paper/10 text-paper hover:bg-paper hover:text-obsidian"
    : isPine
    ? "border-white bg-white text-[#08533b] hover:bg-obsidian hover:border-obsidian hover:text-white"
    : "border-ink bg-ink text-paper hover:border-pine hover:bg-pine hover:text-white";

  return (
    <article
      id={`work-${work.id}`}
      className={cn(
        "group relative flex h-full scroll-mt-28 flex-col overflow-hidden rounded-[2px] border lg:scroll-mt-14",
        articleSurface
      )}
    >
      {/* Decorative clipped rings on dark monolith */}
      {isMonolith && (
        <svg
          aria-hidden="true"
          viewBox="0 0 180 180"
          className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 opacity-25"
        >
          <circle cx="90" cy="90" r="82" fill="none" stroke="#34d399" strokeWidth="1" strokeDasharray="8 6" />
          <circle cx="90" cy="90" r="56" fill="none" stroke="#F2F4F2" strokeWidth="1" />
        </svg>
      )}

      {/* Top accent bar */}
      <div
        aria-hidden="true"
        className={cn(
          "h-[2px] w-full",
          isFlagship
            ? "bg-pine"
            : isMonolith
            ? "bg-[#f59e0b]"
            : isPine
            ? "bg-[#fde68a]"
            : isArchive
            ? "bg-ink"
            : "origin-left scale-x-100 bg-ink/80"
        )}
      />

      {/* BAND 1: Zero-padded index + domain tag + status badge */}
      <div
        className={cn(
          "relative z-10 flex flex-wrap items-center justify-between gap-2 border-b px-5 py-3",
          borderRule
        )}
      >
        <div className="flex min-w-0 flex-wrap items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.12em]">
          <span className="font-semibold tabular-nums">{work.index}</span>
          <span aria-hidden="true" className="opacity-40">
            —
          </span>
          <span className={mutedText}>{work.domainTag}</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {work.isRedacted && (
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-[2px] border px-2 py-0.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.08em]",
                isPine
                  ? "border-white/35 bg-white/10 text-white"
                  : "border-ink/25 bg-paper text-ink-muted"
              )}
            >
              <Lock className="h-2.5 w-2.5" aria-hidden="true" />
              <span>Redacted</span>
            </span>
          )}
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-[2px] border px-2 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.1em]",
              getBadgeStyle(work.status, theme)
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

      {/* BAND 2: Bespoke Editorial Spread Body */}
      <div className={cn("relative z-10 flex-1 border-b px-5 py-5 sm:px-6 sm:py-6", borderRule)}>
        {/* Header Row */}
        <div
          className={cn(
            "flex flex-col justify-between gap-4",
            !compact && "sm:flex-row sm:items-start"
          )}
        >
          <div className="min-w-0 flex-1">
            {isArchive && (
              <p className="mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                No Longer Operational · Retired Venture
              </p>
            )}
            <h3
              className={cn(
                "font-display font-normal leading-[1.02] tracking-[-0.02em]",
                isFlagship
                  ? "text-[42px] sm:text-[52px]"
                  : isMonolith
                  ? "text-[38px] sm:text-[46px]"
                  : isArchive
                  ? "text-[38px] sm:text-[44px]"
                  : "text-[32px] sm:text-[38px]"
              )}
            >
              {work.title}
            </h3>
            <p className={cn("mt-2.5 max-w-3xl text-[14.5px] leading-[1.6]", mutedText)}>
              {work.thesis}
            </p>
          </div>

          <SegmentedToggle
            workId={work.id}
            workTitle={work.title}
            tab={tab}
            setTab={setTab}
            theme={theme}
            reduceMotion={reduceMotion}
          />
        </div>

        {/* KPI callout strip for flagship / monolith / spec spreads */}
        {work.kpis && work.kpis.length > 0 && !compact && (
          <dl
            className={cn(
              "mt-5 grid grid-cols-1 gap-3 border-y py-3.5 sm:grid-cols-3",
              borderRule
            )}
          >
            {work.kpis.map((kpi) => (
              <div key={kpi.label}>
                <dt className={cn("font-mono text-[9.5px] uppercase tracking-[0.12em]", mutedText)}>
                  {kpi.label}
                </dt>
                <dd
                  className={cn(
                    "mt-0.5 font-mono text-[17px] font-semibold tracking-[-0.02em] tabular-nums",
                    isMonolith
                      ? "text-[#34d399]"
                      : isPine
                      ? "text-[#fde68a]"
                      : "text-pine"
                  )}
                >
                  {kpi.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        {/* Bespoke Interactive Artifact / Comparison inside each spread */}
        {isFlagship && (
          <div className="mt-5">
            <KantoSpecimen />
          </div>
        )}

        {isPine && (
          <div className="mt-5">
            <ZiaRoutingSpecimen />
          </div>
        )}

        {isRedactedSpec && (
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-stretch">
            <div className="rounded-[2px] border border-rule bg-paper p-3.5 sm:col-span-5">
              <p className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                Before // Legacy Workflow
              </p>
              <p className="mt-1.5 text-[13px] leading-[1.5] text-ink-muted">
                Brittle scraping and manual retrieval steps coupled tightly to upstream layout assumptions.
              </p>
            </div>
            <div className="hidden items-center justify-center sm:col-span-2 sm:flex">
              <ArrowRight className="h-4 w-4 text-pine" aria-hidden="true" />
            </div>
            <div className="rounded-[2px] border border-pine/40 bg-pine-soft p-3.5 sm:col-span-5">
              <p className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.12em] text-pine">
                After // Server Middleware
              </p>
              <p className="mt-1.5 text-[13px] leading-[1.5] text-ink">
                Python + SQLAlchemy service querying Teradata via parameterized SQL behind automated checks.
              </p>
            </div>
          </div>
        )}

        {/* Stack tags */}
        <ul
          aria-label={`${work.title} technology stack`}
          className="mt-4 flex flex-wrap gap-1.5"
        >
          {work.stack.map((tech) => (
            <li
              key={tech}
              className={cn(
                "rounded-[2px] border px-2 py-0.5 font-mono text-[10px]",
                tagClass
              )}
            >
              {tech}
            </li>
          ))}
        </ul>

        {/* Gliding Overview / System Flow tab panel */}
        <div className={cn("mt-5 border-t pt-4", borderRule)}>
          {tab === "overview" ? (
            <div
              id={`panel-${work.id}-overview`}
              role="tabpanel"
              aria-labelledby={`tab-${work.id}-overview`}
              className="panel-fade space-y-3"
            >
              <p className={cn("max-w-3xl text-[13.5px] leading-[1.68]", bodyText)}>
                {work.overview}
              </p>
              {work.statusNote && (
                <div
                  className={cn(
                    "border-l-2 px-3.5 py-2.5 text-[12px] leading-[1.55]",
                    isMonolith
                      ? "border-l-[#f59e0b] bg-paper/5 text-paper/75"
                      : isPine
                      ? "border-l-[#fde68a] bg-[#08533b] text-white/85"
                      : work.id === "kanto"
                      ? "border-l-amber bg-paper text-ink-muted"
                      : isArchive
                      ? "border-l-ink/50 bg-surface text-ink-muted"
                      : "border-l-pine bg-paper text-ink-muted"
                  )}
                >
                  {work.statusNote}
                </div>
              )}
            </div>
          ) : (
            <div
              id={`panel-${work.id}-flow`}
              role="tabpanel"
              aria-labelledby={`tab-${work.id}-flow`}
              className="panel-fade"
            >
              <SystemFlowStrip
                nodes={work.systemFlow}
                caption={work.flowCaption}
                theme={theme}
                compact={compact}
              />
            </div>
          )}
        </div>
      </div>

      {/* BAND 3: Concrete highlights + Honesty note + Links & Deep Dossier Trigger */}
      <div
        className={cn(
          "relative z-10 px-5 py-4 sm:px-6",
          isMonolith
            ? "bg-[#121a17]"
            : isPine
            ? "bg-[#08533b]"
            : isArchive
            ? "bg-surface/70"
            : "bg-paper/60"
        )}
      >
        <ul className="space-y-1.5">
          {work.highlights.map((highlight, idx) => (
            <li
              key={idx}
              className={cn("flex items-start gap-2.5 text-[12.5px] leading-[1.55]", bodyText)}
            >
              <span
                className={cn(
                  "mt-0.5 shrink-0 font-mono text-[10px] font-semibold tabular-nums",
                  isMonolith
                    ? "text-[#34d399]"
                    : isPine
                    ? "text-[#fde68a]"
                    : "text-pine"
                )}
              >
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        {work.honestyNote && (
          <p className={cn("mt-3 font-mono text-[9.5px] leading-[1.45]", mutedText)}>
            NOTE // {work.honestyNote}
          </p>
        )}

        <div
          className={cn(
            "mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3.5",
            borderRule
          )}
        >
          <div className="flex flex-wrap items-center gap-2">
            {work.links.map((link) =>
              link.href ? (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className={cn(
                    "group/link inline-flex items-center gap-1.5 rounded-[2px] border px-3 py-1.5 font-mono text-[10.5px] font-medium transition-colors duration-150",
                    isMonolith
                      ? "border-[#34d399] bg-[#34d399]/15 text-[#a7f3d0] hover:bg-[#34d399] hover:text-obsidian"
                      : isPine
                      ? "border-white/50 bg-transparent text-white hover:bg-white hover:text-[#08533b]"
                      : "border-ink bg-surface text-ink hover:border-pine hover:bg-pine hover:text-white"
                  )}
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
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-[2px] border border-dashed px-2.5 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.06em]",
                    isMonolith
                      ? "border-paper/25 bg-paper/5 text-paper/65"
                      : isPine
                      ? "border-white/35 bg-white/5 text-white/75"
                      : "border-ink/25 bg-surface text-ink-muted"
                  )}
                >
                  <span>{link.label}</span>
                </span>
              )
            )}
          </div>

          <button
            type="button"
            onClick={() => onOpenDossier(work)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-[2px] border px-3 py-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] transition-colors duration-150",
              dossierBtnClass
            )}
          >
            <span>{isArchive ? "Post-Mortem Dossier" : "Read Dossier"}</span>
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
