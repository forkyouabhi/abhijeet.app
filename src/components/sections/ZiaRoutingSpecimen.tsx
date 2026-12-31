"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface TicketScenario {
  id: string;
  label: string;
  summary: string;
  confidence: number;
  outcome: "AUTO" | "FALLBACK";
  group: string;
  note: string;
}

const SCENARIOS: TicketScenario[] = [
  {
    id: "vpn",
    label: "VPN Timeout",
    summary: "Synthetic ticket: remote client fails handshake after password reset.",
    confidence: 94,
    outcome: "AUTO",
    group: "Network & Access [Redacted]",
    note: "Above confidence gate (≥ 80%). Auto-assigned to predicted group + tech.",
  },
  {
    id: "printer",
    label: "Driver Stall",
    summary: "Synthetic ticket: workstation spooler fails to bind signed driver.",
    confidence: 89,
    outcome: "AUTO",
    group: "Endpoint Systems [Redacted]",
    note: "Above confidence gate (≥ 80%). Historical match routes directly.",
  },
  {
    id: "ambiguous",
    label: "Mixed Vendor",
    summary: "Synthetic ticket: vague request spanning procurement, firewall, and licensing.",
    confidence: 51,
    outcome: "FALLBACK",
    group: "Manual Triage Queue",
    note: "Below confidence gate (< 80%). Abstains and sends cleanly to human review.",
  },
];

export function ZiaRoutingSpecimen() {
  const [selectedId, setSelectedId] = useState<string>(SCENARIOS[2].id);
  const scenario =
    SCENARIOS.find((s) => s.id === selectedId) ?? SCENARIOS[0];

  return (
    <div className="min-w-0 border border-white/15 bg-surface p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div className="flex flex-wrap gap-4 font-mono text-[10px] uppercase tracking-[0.1em]">
          {SCENARIOS.map((item) => {
            const isActive = item.id === scenario.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedId(item.id)}
                className={cn(
                  "transition-colors",
                  isActive
                    ? item.outcome === "AUTO"
                      ? "text-ink underline underline-offset-4"
                      : "text-accent underline underline-offset-4"
                    : "text-ink-dim hover:text-ink-muted"
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <span className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-ink-dim">
          Synthetic
        </span>
      </div>

      <p className="mt-4 text-[13px] leading-[1.55] text-ink-muted">
        {scenario.summary}
      </p>

      <div className="mt-4">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.1em]">
          <span className="text-ink-dim">Zia Confidence</span>
          <span className="tabular-nums text-ink">{scenario.confidence}%</span>
        </div>
        <div className="mt-1.5 h-px w-full bg-white/15">
          <div
            className={cn(
              "h-[2px] origin-left transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
              scenario.outcome === "AUTO" ? "bg-ink" : "bg-accent"
            )}
            style={{ transform: `scaleX(${scenario.confidence / 100})` }}
          />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px]">
        <span className="text-ink">→ {scenario.group}</span>
        <span
          className={cn(
            "uppercase tracking-[0.1em]",
            scenario.outcome === "AUTO" ? "text-ink-muted" : "text-accent"
          )}
        >
          {scenario.outcome === "AUTO" ? "Auto-Assigned" : "Fallback Guard"}
        </span>
      </div>

      <p className="mt-2 font-mono text-[10px] text-ink-dim">{scenario.note}</p>
    </div>
  );
}
