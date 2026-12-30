import { Fragment } from "react";
import type { FlowNode } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export type FlowTheme = "light" | "dark" | "pine";

interface SystemFlowStripProps {
  nodes: FlowNode[];
  caption?: string;
  theme?: FlowTheme;
  compact?: boolean;
}

function HorizontalArrow({
  delayMs,
  tone,
  theme,
}: {
  delayMs: number;
  tone: "pine" | "amber";
  theme: FlowTheme;
}) {
  const strokeColor =
    theme === "light" ? "rgba(15,21,19,0.55)" : "rgba(255,255,255,0.55)";
  const packetColor =
    tone === "amber"
      ? theme === "light"
        ? "#C46A08"
        : "#F59E0B"
      : theme === "light"
      ? "#0B6E4F"
      : "#34D399";

  return (
    <svg
      aria-hidden="true"
      width="22"
      height="16"
      viewBox="0 0 22 16"
      className="shrink-0 overflow-visible"
    >
      <line x1="0" y1="8" x2="18" y2="8" stroke={strokeColor} strokeWidth="1.2" />
      <polyline
        points="13.5,3.5 19,8 13.5,12.5"
        fill="none"
        stroke={strokeColor}
        strokeWidth="1.2"
      />
      <rect
        x="0"
        y="5.5"
        width="5"
        height="5"
        fill={packetColor}
        className="packet-x"
        style={{ animationDelay: `${delayMs}ms` }}
      />
    </svg>
  );
}

function VerticalArrow({
  delayMs,
  tone,
  theme,
}: {
  delayMs: number;
  tone: "pine" | "amber";
  theme: FlowTheme;
}) {
  const strokeColor =
    theme === "light" ? "rgba(15,21,19,0.55)" : "rgba(255,255,255,0.55)";
  const packetColor =
    tone === "amber"
      ? theme === "light"
        ? "#C46A08"
        : "#F59E0B"
      : theme === "light"
      ? "#0B6E4F"
      : "#34D399";

  return (
    <svg
      aria-hidden="true"
      width="16"
      height="22"
      viewBox="0 0 16 22"
      className="shrink-0 overflow-visible"
    >
      <line x1="8" y1="0" x2="8" y2="18" stroke={strokeColor} strokeWidth="1.2" />
      <polyline
        points="3.5,13 8,18.5 12.5,13"
        fill="none"
        stroke={strokeColor}
        strokeWidth="1.2"
      />
      <rect
        x="5.5"
        y="0"
        width="5"
        height="5"
        fill={packetColor}
        className="packet-y"
        style={{ animationDelay: `${delayMs}ms` }}
      />
    </svg>
  );
}

function getCardClasses(theme: FlowTheme, accent: FlowNode["accent"]) {
  if (theme === "dark") {
    const borderTop =
      accent === "vermilion"
        ? "border-t-2 border-t-[#f59e0b]"
        : accent === "cobalt"
        ? "border-t-2 border-t-[#34d399]"
        : "border-t-2 border-t-paper/35";
    return cn("border border-paper/15 bg-[#151d1a] text-paper", borderTop);
  }
  if (theme === "pine") {
    const borderTop =
      accent === "vermilion"
        ? "border-t-2 border-t-[#fde68a]"
        : accent === "cobalt"
        ? "border-t-2 border-t-white"
        : "border-t-2 border-t-white/40";
    return cn("border border-white/25 bg-[#08533b] text-white", borderTop);
  }
  const borderTop =
    accent === "vermilion"
      ? "border-t-2 border-t-amber"
      : accent === "cobalt"
      ? "border-t-2 border-t-pine"
      : "border-t-2 border-t-ink/30";
  return cn("border border-ink/20 bg-paper text-ink", borderTop);
}

function getBadgeClasses(theme: FlowTheme, accent: FlowNode["accent"]) {
  if (theme === "dark" || theme === "pine") {
    if (accent === "vermilion") {
      return "border-[#f59e0b] bg-[#f59e0b]/20 text-[#fde68a]";
    }
    if (accent === "cobalt") {
      return "border-[#34d399] bg-[#34d399]/15 text-[#a7f3d0]";
    }
    return "border-white/25 bg-white/10 text-white/80";
  }
  if (accent === "vermilion") return "border-amber bg-amber-soft text-amber";
  if (accent === "cobalt") return "border-pine bg-pine-soft text-pine";
  return "border-rule bg-surface text-ink-muted";
}

function getConnectorTone(accent: FlowNode["accent"]): "pine" | "amber" {
  return accent === "vermilion" ? "amber" : "pine";
}

export function SystemFlowStrip({
  nodes,
  caption,
  theme = "light",
  compact = false,
}: SystemFlowStripProps) {
  const mutedText =
    theme === "dark"
      ? "text-paper/65"
      : theme === "pine"
      ? "text-white/75"
      : "text-ink-muted";
  const labelText =
    theme === "dark"
      ? "text-paper/50"
      : theme === "pine"
      ? "text-white/70"
      : "text-ink-muted";

  // Compact vertical layout for narrower diptych poster cards
  if (compact) {
    return (
      <div className="min-w-0">
        <div className="flex flex-col items-stretch">
          {nodes.map((node, idx) => (
            <Fragment key={node.step}>
              <div
                className={cn(
                  "node-cascade min-w-0 rounded-[2px] p-3 transition-transform duration-150 hover:-translate-y-0.5",
                  getCardClasses(theme, node.accent)
                )}
                style={{ animationDelay: `${idx * 80}ms` }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={cn(
                      "font-mono text-[9.5px] font-semibold tabular-nums",
                      labelText
                    )}
                  >
                    NODE {node.step}
                  </span>
                  {node.badge && (
                    <span
                      className={cn(
                        "rounded-[2px] border px-1.5 py-0.5 font-mono text-[8.5px] font-semibold uppercase tracking-[0.06em]",
                        getBadgeClasses(theme, node.accent)
                      )}
                    >
                      {node.badge}
                    </span>
                  )}
                </div>
                <p className="mt-1 font-sans text-[12.5px] font-semibold leading-snug">
                  {node.title}
                </p>
                <p className={cn("mt-0.5 text-[11.5px] leading-[1.45]", mutedText)}>
                  {node.detail}
                </p>
              </div>
              {idx < nodes.length - 1 && (
                <div className="flex items-center justify-center py-1">
                  <VerticalArrow
                    delayMs={idx * 420}
                    tone={getConnectorTone(node.accent)}
                    theme={theme}
                  />
                </div>
              )}
            </Fragment>
          ))}
        </div>
        {caption && (
          <p className={cn("mt-2.5 font-mono text-[9.5px] tracking-[0.04em]", labelText)}>
            FIG // {caption}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="min-w-0">
      {/* Mobile vertical pipeline */}
      <div className="flex flex-col items-stretch md:hidden">
        {nodes.map((node, idx) => (
          <Fragment key={node.step}>
            <div
              className={cn(
                "node-cascade min-w-0 rounded-[2px] p-3.5 transition-transform duration-150 hover:-translate-y-0.5",
                getCardClasses(theme, node.accent)
              )}
              style={{ animationDelay: `${idx * 85}ms` }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={cn(
                    "font-mono text-[10px] font-semibold tabular-nums",
                    labelText
                  )}
                >
                  NODE {node.step}
                </span>
                {node.badge && (
                  <span
                    className={cn(
                      "rounded-[2px] border px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.08em]",
                      getBadgeClasses(theme, node.accent)
                    )}
                  >
                    {node.badge}
                  </span>
                )}
              </div>
              <p className="mt-1.5 font-sans text-[13px] font-semibold leading-snug">
                {node.title}
              </p>
              <p className={cn("mt-1 text-[12px] leading-[1.5]", mutedText)}>
                {node.detail}
              </p>
            </div>
            {idx < nodes.length - 1 && (
              <div className="flex items-center justify-center py-1">
                <VerticalArrow
                  delayMs={idx * 420}
                  tone={getConnectorTone(node.accent)}
                  theme={theme}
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
                "node-cascade min-w-0 rounded-[2px] p-3.5 transition-transform duration-150 hover:-translate-y-0.5",
                getCardClasses(theme, node.accent)
              )}
              style={{ animationDelay: `${idx * 85}ms` }}
            >
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <span
                  className={cn(
                    "font-mono text-[10px] font-semibold tabular-nums",
                    labelText
                  )}
                >
                  {node.step} / {String(nodes.length).padStart(2, "0")}
                </span>
                {node.badge && (
                  <span
                    className={cn(
                      "rounded-[2px] border px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.08em]",
                      getBadgeClasses(theme, node.accent)
                    )}
                  >
                    {node.badge}
                  </span>
                )}
              </div>
              <p className="mt-1.5 font-sans text-[13px] font-semibold leading-snug">
                {node.title}
              </p>
              <p className={cn("mt-1 text-[12px] leading-[1.5]", mutedText)}>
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
                "node-cascade flex min-w-0 flex-1 flex-col justify-between rounded-[2px] p-3.5 transition-transform duration-150 hover:-translate-y-0.5",
                getCardClasses(theme, node.accent)
              )}
              style={{ animationDelay: `${idx * 85}ms` }}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <span
                    className={cn(
                      "font-mono text-[10px] font-semibold tabular-nums",
                      labelText
                    )}
                  >
                    {node.step}
                  </span>
                  {node.badge && (
                    <span
                      className={cn(
                        "rounded-[2px] border px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.06em]",
                        getBadgeClasses(theme, node.accent)
                      )}
                    >
                      {node.badge}
                    </span>
                  )}
                </div>
                <p className="mt-2 font-sans text-[13px] font-semibold leading-snug">
                  {node.title}
                </p>
                <p className={cn("mt-1 text-[12px] leading-[1.5]", mutedText)}>
                  {node.detail}
                </p>
              </div>
            </div>
            {idx < nodes.length - 1 && (
              <div className="flex items-center justify-center">
                <HorizontalArrow
                  delayMs={idx * 420}
                  tone={getConnectorTone(node.accent)}
                  theme={theme}
                />
              </div>
            )}
          </Fragment>
        ))}
      </div>

      {caption && (
        <p className={cn("mt-2.5 font-mono text-[10px] tracking-[0.04em]", labelText)}>
          FIG // {caption}
        </p>
      )}
    </div>
  );
}
