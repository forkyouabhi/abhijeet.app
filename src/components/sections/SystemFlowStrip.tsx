import { Fragment } from "react";
import type { FlowNode } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface SystemFlowStripProps {
  nodes: FlowNode[];
  caption?: string;
}

function HorizontalArrow({
  delayMs,
  tone,
}: {
  delayMs: number;
  tone: "pine" | "amber";
}) {
  return (
    <svg
      aria-hidden="true"
      width="24"
      height="16"
      viewBox="0 0 24 16"
      className="shrink-0 overflow-visible text-ink/60"
    >
      <line x1="0" y1="8" x2="20" y2="8" stroke="currentColor" strokeWidth="1.2" />
      <polyline
        points="15,3.5 20.5,8 15,12.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <rect
        x="0"
        y="5.5"
        width="5"
        height="5"
        fill={tone === "amber" ? "#C46A08" : "#0B6E4F"}
        className="packet-x"
        style={{ animationDelay: `${delayMs}ms` }}
      />
    </svg>
  );
}

function VerticalArrow({
  delayMs,
  tone,
}: {
  delayMs: number;
  tone: "pine" | "amber";
}) {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="22"
      viewBox="0 0 16 22"
      className="shrink-0 overflow-visible text-ink/60"
    >
      <line x1="8" y1="0" x2="8" y2="18" stroke="currentColor" strokeWidth="1.2" />
      <polyline
        points="3.5,13 8,18.5 12.5,13"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <rect
        x="5.5"
        y="0"
        width="5"
        height="5"
        fill={tone === "amber" ? "#C46A08" : "#0B6E4F"}
        className="packet-y"
        style={{ animationDelay: `${delayMs}ms` }}
      />
    </svg>
  );
}

function getAccentBorder(accent: FlowNode["accent"]) {
  if (accent === "vermilion") return "border-t-2 border-t-amber";
  if (accent === "cobalt") return "border-t-2 border-t-pine";
  return "border-t-2 border-t-ink/30";
}

function getBadgeClasses(accent: FlowNode["accent"]) {
  if (accent === "vermilion") {
    return "border-amber bg-amber-soft text-amber";
  }
  if (accent === "cobalt") {
    return "border-pine bg-pine-soft text-pine";
  }
  return "border-rule bg-surface text-ink-muted";
}

function getConnectorTone(accent: FlowNode["accent"]): "pine" | "amber" {
  return accent === "vermilion" ? "amber" : "pine";
}

export function SystemFlowStrip({ nodes, caption }: SystemFlowStripProps) {
  return (
    <div className="min-w-0">
      {/* Mobile vertical pipeline */}
      <div className="flex flex-col items-stretch md:hidden">
        {nodes.map((node, idx) => (
          <Fragment key={node.step}>
            <div
              className={cn(
                "node-cascade min-w-0 rounded-[2px] border border-ink/20 bg-paper p-3.5 transition-transform duration-150 hover:-translate-y-0.5",
                getAccentBorder(node.accent)
              )}
              style={{ animationDelay: `${idx * 85}ms` }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-semibold tabular-nums text-ink-muted">
                  NODE {node.step}
                </span>
                {node.badge && (
                  <span
                    className={cn(
                      "rounded-[2px] border px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.08em]",
                      getBadgeClasses(node.accent)
                    )}
                  >
                    {node.badge}
                  </span>
                )}
              </div>
              <p className="mt-1.5 font-sans text-[13px] font-semibold leading-snug text-ink">
                {node.title}
              </p>
              <p className="mt-1 text-[12px] leading-[1.5] text-ink-muted">
                {node.detail}
              </p>
            </div>
            {idx < nodes.length - 1 && (
              <div className="flex items-center justify-center py-1">
                <VerticalArrow
                  delayMs={idx * 420}
                  tone={getConnectorTone(node.accent)}
                />
              </div>
            )}
          </Fragment>
        ))}
      </div>

      {/* Tablet 2x2 grid for 4-node strips */}
      {nodes.length >= 4 && (
        <div className="hidden grid-cols-2 gap-3 md:grid xl:hidden">
          {nodes.map((node, idx) => (
            <div
              key={node.step}
              className={cn(
                "node-cascade min-w-0 rounded-[2px] border border-ink/20 bg-paper p-3.5 transition-transform duration-150 hover:-translate-y-0.5",
                getAccentBorder(node.accent)
              )}
              style={{ animationDelay: `${idx * 85}ms` }}
            >
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <span className="font-mono text-[10px] font-semibold tabular-nums text-ink-muted">
                  {node.step} / {String(nodes.length).padStart(2, "0")}
                </span>
                {node.badge && (
                  <span
                    className={cn(
                      "rounded-[2px] border px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.08em]",
                      getBadgeClasses(node.accent)
                    )}
                  >
                    {node.badge}
                  </span>
                )}
              </div>
              <p className="mt-1.5 font-sans text-[13px] font-semibold leading-snug text-ink">
                {node.title}
              </p>
              <p className="mt-1 text-[12px] leading-[1.5] text-ink-muted">
                {node.detail}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Desktop horizontal connected node strip with animated signal packets */}
      <div
        className={cn(
          "hidden items-stretch gap-2",
          nodes.length >= 4 ? "xl:flex" : "md:flex"
        )}
      >
        {nodes.map((node, idx) => (
          <Fragment key={node.step}>
            <div
              className={cn(
                "node-cascade flex min-w-0 flex-1 flex-col justify-between rounded-[2px] border border-ink/20 bg-paper p-3.5 transition-transform duration-150 hover:-translate-y-0.5",
                getAccentBorder(node.accent)
              )}
              style={{ animationDelay: `${idx * 85}ms` }}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <span className="font-mono text-[10px] font-semibold tabular-nums text-ink-muted">
                    {node.step}
                  </span>
                  {node.badge && (
                    <span
                      className={cn(
                        "rounded-[2px] border px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.06em]",
                        getBadgeClasses(node.accent)
                      )}
                    >
                      {node.badge}
                    </span>
                  )}
                </div>
                <p className="mt-2 font-sans text-[13px] font-semibold leading-snug text-ink">
                  {node.title}
                </p>
                <p className="mt-1 text-[12px] leading-[1.5] text-ink-muted">
                  {node.detail}
                </p>
              </div>
            </div>
            {idx < nodes.length - 1 && (
              <div className="flex items-center justify-center">
                <HorizontalArrow
                  delayMs={idx * 420}
                  tone={getConnectorTone(node.accent)}
                />
              </div>
            )}
          </Fragment>
        ))}
      </div>

      {caption && (
        <p className="mt-2.5 font-mono text-[10px] tracking-[0.04em] text-ink-muted">
          FIG // {caption}
        </p>
      )}
    </div>
  );
}
