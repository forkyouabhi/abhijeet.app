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
    label: "VPN Auth Timeout",
    summary: "Synthetic ticket: remote client fails authentication handshake after password reset.",
    confidence: 94,
    outcome: "AUTO",
    group: "Network & Access [Redacted Queue]",
    note: "Above confidence gate (≥ 80%). Auto-assigned directly to predicted group + technician.",
  },
  {
    id: "printer",
    label: "Driver Queue Stall",
    summary: "Synthetic ticket: workstation spooler fails to bind signed network printer driver.",
    confidence: 89,
    outcome: "AUTO",
    group: "Endpoint Systems [Redacted Queue]",
    note: "Above confidence gate (≥ 80%). Historical match routes straight to endpoint queue.",
  },
  {
    id: "ambiguous",
    label: "Mixed Vendor Access",
    summary: "Synthetic ticket: vague request spanning procurement, firewall exception, and licensing.",
    confidence: 51,
    outcome: "FALLBACK",
    group: "Manual Triage Queue",
    note: "Below confidence gate (< 80%). Guardrail abstains and sends cleanly to human review.",
  },
];

export function ZiaRoutingSpecimen() {
  const [selectedId, setSelectedId] = useState<string>(SCENARIOS[2].id);
  const scenario =
    SCENARIOS.find((s) => s.id === selectedId) ?? SCENARIOS[0];

  return (
    <div className="rounded-[2px] border border-white/25 bg-[#08533b] p-3.5 text-white">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-2 font-mono text-[9.5px] uppercase tracking-[0.12em] text-white/75">
        <span>Zia Routing Simulator</span>
        <span>Synthetic examples</span>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {SCENARIOS.map((item) => {
          const isActive = item.id === scenario.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setSelectedId(item.id)}
              className={cn(
                "rounded-[2px] border px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.06em] transition-colors duration-150",
                isActive
                  ? "border-white bg-white text-[#08533b] font-semibold"
                  : "border-white/30 bg-transparent text-white/85 hover:border-white"
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="mt-3 rounded-[2px] border border-white/20 bg-obsidian/45 p-3">
        <p className="text-[12px] leading-[1.5] text-white/85">
          {scenario.summary}
        </p>

        {/* Confidence bar */}
        <div className="mt-3">
          <div className="flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.08em]">
            <span className="text-white/70">Zia Confidence</span>
            <span className="font-semibold tabular-nums text-white">
              {scenario.confidence}%
            </span>
          </div>
          <div className="mt-1.5 h-1.5 w-full bg-white/15">
            <div
              className={cn(
                "h-full origin-left transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                scenario.outcome === "AUTO" ? "bg-[#34d399]" : "bg-[#f59e0b]"
              )}
              style={{ transform: `scaleX(${scenario.confidence / 100})` }}
            />
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-2.5 font-mono text-[9.5px]">
          <span className="text-white/90">→ {scenario.group}</span>
          <span
            className={cn(
              "rounded-[2px] border px-1.5 py-0.5 font-semibold uppercase tracking-[0.08em]",
              scenario.outcome === "AUTO"
                ? "border-[#34d399] bg-[#34d399]/15 text-[#a7f3d0]"
                : "border-[#f59e0b] bg-[#f59e0b]/20 text-[#fde68a]"
            )}
          >
            {scenario.outcome === "AUTO" ? "Auto-Assigned" : "Fallback Guard"}
          </span>
        </div>

        <p className="mt-2 font-mono text-[9.5px] leading-[1.45] text-white/65">
          {scenario.note}
        </p>
      </div>
    </div>
  );
}
