import { Fragment } from "react";
import type { FlowNode } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface SystemFlowStripProps {
  nodes: FlowNode[];
  caption?: string;
}

function HorizontalArrow({
  delayMs,
  accent,
}: {
  delayMs: number;
  accent?: FlowNode["accent"];
}) {
  const packetFill = accent === "vermilion" ? "#FF4D00" : "#F4F4F5";
  return (
    <svg
      aria-hidden="true"
      width="22"
      height="16"
      viewBox="0 0 22 16"
      className="shrink-0 overflow-visible"
    >
      <line
        x1="0"
        y1="8"
        x2="18"
        y2="8"
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="1"
      />
      <polyline
        points="14,4 19,8 14,12"
        fill="none"
        stroke="rgba(255,255,255,0.45)"
        strokeWidth="1"
      />
      <rect
        x="0"
        y="6"
        width="4"
        height="4"
        fill={packetFill}
        className="packet-x"
        style={{ animationDelay: `${delayMs}ms` }}
      />
    </svg>
  );
}

function VerticalArrow({
  delayMs,
  accent,
}: {
  delayMs: number;
  accent?: FlowNode["accent"];
}) {
  const packetFill = accent === "vermilion" ? "#FF4D00" : "#F4F4F5";
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="22"
      viewBox="0 0 16 22"
      className="shrink-0 overflow-visible"
    >
      <line
        x1="8"
        y1="0"
        x2="8"
        y2="18"
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="1"
      />
      <polyline
        points="4,14 8,19 12,14"
        fill="none"
        stroke="rgba(255,255,255,0.45)"
        strokeWidth="1"
      />
      <rect
        x="6"
        y="0"
        width="4"
        height="4"
        fill={packetFill}
        className="packet-y"
        style={{ animationDelay: `${delayMs}ms` }}
      />
    </svg>
  );
}

export function SystemFlowStrip({ nodes, caption }: SystemFlowStripProps) {
  return (
    <div className="min-w-0">
      {/* Mobile vertical stack */}
      <div className="flex flex-col items-stretch md:hidden">
        {nodes.map((node, idx) => {
          const isGuard = node.accent === "vermilion";
          return (
            <Fragment key={node.step}>
              <div
                className={cn(
                  "node-cascade min-w-0 border border-white/15 bg-surface p-3.5",
                  isGuard ? "border-t-accent" : "border-t-white/30"
                )}
                style={{ animationDelay: `${idx * 70}ms` }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[9.5px] tabular-nums text-ink-dim">
                    {node.step}
                  </span>
                  {node.badge && (
                    <span
                      className={cn(
                        "font-mono text-[9px] uppercase tracking-[0.1em]",
                        isGuard ? "text-accent" : "text-ink-muted"
                      )}
                    >
                      {node.badge}
                    </span>
                  )}
                </div>
                <p className="mt-1.5 font-display text-[13.5px] font-semibold leading-snug text-ink">
                  {node.title}
                </p>
                <p className="mt-1 text-[12px] leading-[1.5] text-ink-muted">
                  {node.detail}
                </p>
              </div>
              {idx < nodes.length - 1 && (
                <div className="flex items-center justify-center py-1">
                  <VerticalArrow delayMs={idx * 400} accent={node.accent} />
                </div>
              )}
            </Fragment>
          );
        })}
      </div>

      {/* Tablet 2x2 grid for 4-node strips */}
      {nodes.length >= 4 && (
        <div className="hidden grid-cols-2 gap-3 md:grid xl:hidden">
          {nodes.map((node, idx) => {
            const isGuard = node.accent === "vermilion";
            return (
              <div
                key={node.step}
                className={cn(
                  "node-cascade min-w-0 border border-white/15 bg-surface p-3.5",
                  isGuard ? "border-t-accent" : "border-t-white/30"
                )}
                style={{ animationDelay: `${idx * 70}ms` }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[9.5px] tabular-nums text-ink-dim">
                    {node.step}
                  </span>
                  {node.badge && (
                    <span
                      className={cn(
                        "font-mono text-[9px] uppercase tracking-[0.1em]",
                        isGuard ? "text-accent" : "text-ink-muted"
                      )}
                    >
                      {node.badge}
                    </span>
                  )}
                </div>
                <p className="mt-1.5 font-display text-[13.5px] font-semibold leading-snug text-ink">
                  {node.title}
                </p>
                <p className="mt-1 text-[12px] leading-[1.5] text-ink-muted">
                  {node.detail}
                </p>
              </div>
            );
          })}
        </div>
      )}

      {/* Desktop horizontal connected strip */}
      <div
        className={cn(
          "hidden items-stretch gap-2",
          nodes.length >= 4 ? "xl:flex" : "md:flex"
        )}
      >
        {nodes.map((node, idx) => {
          const isGuard = node.accent === "vermilion";
          return (
            <Fragment key={node.step}>
              <div
                className={cn(
                  "node-cascade flex min-w-0 flex-1 flex-col justify-between border border-white/15 bg-surface p-3.5 transition-colors hover:border-white/30",
                  isGuard ? "border-t-accent" : "border-t-white/30"
                )}
                style={{ animationDelay: `${idx * 70}ms` }}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="font-mono text-[9.5px] tabular-nums text-ink-dim">
                      {node.step}
                    </span>
                    {node.badge && (
                      <span
                        className={cn(
                          "font-mono text-[8.5px] uppercase tracking-[0.08em]",
                          isGuard ? "text-accent" : "text-ink-muted"
                        )}
                      >
                        {node.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 font-display text-[13px] font-semibold leading-snug text-ink">
                    {node.title}
                  </p>
                  <p className="mt-1 text-[11.5px] leading-[1.5] text-ink-muted">
                    {node.detail}
                  </p>
                </div>
              </div>
              {idx < nodes.length - 1 && (
                <div className="flex items-center justify-center">
                  <HorizontalArrow delayMs={idx * 400} accent={node.accent} />
                </div>
              )}
            </Fragment>
          );
        })}
      </div>

      {caption && (
        <p className="mt-3 font-mono text-[10px] text-ink-dim">
          {caption}
        </p>
      )}
    </div>
  );
}
