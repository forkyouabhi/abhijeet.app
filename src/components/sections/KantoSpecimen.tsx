"use client";

import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw, ShieldAlert, ShieldCheck, SkipForward } from "lucide-react";
import { cn } from "@/lib/utils";

type SpecimenMode = "display" | "ssrf";

interface ProbeCase {
  id: string;
  label: string;
  url: string;
  resolved: string;
  verdict: "ALLOW" | "BLOCK";
  code: string;
  reason: string;
}

const PROBE_CASES: ProbeCase[] = [
  {
    id: "weather",
    label: "Weather API",
    url: "https://api.open-meteo.com/v1/forecast",
    resolved: "94.130.142.35 (public)",
    verdict: "ALLOW",
    code: "200 OK",
    reason: "Public unicast IPv4 verified; HTTPS scheme allowed; safe redirect check passed.",
  },
  {
    id: "loopback",
    label: "Localhost Probe",
    url: "http://127.0.0.1:8000/admin",
    resolved: "127.0.0.1 (RFC 1122 loopback)",
    verdict: "BLOCK",
    code: "403 BLOCKED",
    reason: "Blocked before socket open: loopback address range 127.0.0.0/8 is denied.",
  },
  {
    id: "metadata",
    label: "Cloud Metadata",
    url: "http://169.254.169.254/latest/meta-data",
    resolved: "169.254.169.254 (link-local)",
    verdict: "BLOCK",
    code: "403 BLOCKED",
    reason: "Blocked before socket open: link-local metadata range 169.254.0.0/16 is denied.",
  },
];

const TRACKS = [
  { title: "Midnight Signal", artist: "Desk Session · 118 BPM" },
  { title: "Drafting Table", artist: "Focus Loop · Instrumental" },
  { title: "Night Commute", artist: "Ambient Cuts · Tape 04" },
];

function formatTimer(totalSeconds: number) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function KantoSpecimen() {
  const [mode, setMode] = useState<SpecimenMode>("display");
  const [joined, setJoined] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [trackIdx, setTrackIdx] = useState(0);
  const [probeId, setProbeId] = useState<ProbeCase["id"]>("metadata");

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const activeProbe =
    PROBE_CASES.find((p) => p.id === probeId) ?? PROBE_CASES[0];
  const track = TRACKS[trackIdx];

  return (
    <div className="min-w-0 rounded-[2px] border border-ink bg-obsidian text-paper">
      {/* Top specimen header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-paper/15 px-3.5 py-2.5">
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-paper/70">
          <span className="inline-block h-1.5 w-1.5 bg-[#34d399]" aria-hidden="true" />
          <span>Interactive Specimen</span>
        </div>

        <div
          role="tablist"
          aria-label="Kanto interactive specimen mode"
          className="inline-flex rounded-[2px] border border-paper/20 bg-paper/5 p-0.5 font-mono text-[9.5px] uppercase tracking-[0.08em]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "display"}
            onClick={() => setMode("display")}
            className={cn(
              "rounded-[2px] px-2.5 py-1 transition-colors duration-150",
              mode === "display"
                ? "bg-pine text-white"
                : "text-paper/65 hover:text-paper"
            )}
          >
            Desk Display
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "ssrf"}
            onClick={() => setMode("ssrf")}
            className={cn(
              "rounded-[2px] px-2.5 py-1 transition-colors duration-150",
              mode === "ssrf"
                ? "bg-amber text-white"
                : "text-paper/65 hover:text-paper"
            )}
          >
            SSRF Guard
          </button>
        </div>
      </div>

      {/* Specimen body */}
      {mode === "display" ? (
        <div className="panel-fade p-4 sm:p-5">
          {/* Flat spare-iPhone landscape desk display bezel */}
          <div className="rounded-[2px] border border-paper/20 bg-[#141c19] p-3.5 sm:p-4">
            {/* Bezel status line */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-paper/10 pb-2.5 font-mono text-[10px] text-paper/60">
              <span className="tabular-nums text-paper/90">09:41 AM · STAND-BY</span>
              <span className="flex items-center gap-2">
                <span>THUNDER BAY · -4°C</span>
                <span className="inline-block h-1.5 w-1.5 bg-[#34d399]" aria-hidden="true" />
              </span>
            </div>

            {/* 3-module glanceable display */}
            <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-12">
              {/* Pre-call meeting module */}
              <div className="flex flex-col justify-between rounded-[2px] border border-paper/15 bg-obsidian p-3 sm:col-span-5">
                <div>
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#34d399]">
                    {joined ? "In Call · Active" : "Next · In 04 min"}
                  </p>
                  <p className="mt-1 font-display text-[22px] leading-tight text-paper">
                    Weekly Sync
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] text-paper/55">
                    Google Calendar · Pre-call view
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setJoined((prev) => !prev)}
                  className={cn(
                    "mt-3 w-full rounded-[2px] border px-2.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] transition-colors duration-150",
                    joined
                      ? "border-[#34d399]/60 bg-[#34d399]/15 text-[#34d399]"
                      : "border-pine bg-pine text-white hover:opacity-90"
                  )}
                >
                  {joined ? "Leave Call" : "One-tap Join"}
                </button>
              </div>

              {/* Focus timer module */}
              <div className="flex flex-col justify-between rounded-[2px] border border-paper/15 bg-obsidian p-3 sm:col-span-4">
                <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-paper/60">
                  Focus Timer
                </p>
                <p className="my-1.5 font-mono text-[26px] font-semibold leading-none tracking-[-0.02em] tabular-nums text-paper">
                  {formatTimer(secondsLeft)}
                </p>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setTimerRunning((prev) => !prev)}
                    className="inline-flex flex-1 items-center justify-center gap-1 rounded-[2px] border border-paper/25 bg-paper/10 px-2 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.06em] text-paper hover:bg-paper/20"
                  >
                    {timerRunning ? (
                      <>
                        <Pause className="h-3 w-3" aria-hidden="true" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3 w-3" aria-hidden="true" />
                        <span>Start</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    aria-label="Reset focus timer"
                    onClick={() => {
                      setTimerRunning(false);
                      setSecondsLeft(25 * 60);
                    }}
                    className="inline-flex items-center justify-center rounded-[2px] border border-paper/20 px-2 py-1.5 text-paper/70 hover:border-paper/50 hover:text-paper"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Spotify client-side token module */}
              <div className="flex flex-col justify-between rounded-[2px] border border-paper/15 bg-obsidian p-3 sm:col-span-3">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#f59e0b]">
                    Spotify
                  </p>
                  <p className="mt-1 truncate text-[12px] font-medium text-paper">
                    {track.title}
                  </p>
                  <p className="truncate font-mono text-[9px] text-paper/50">
                    {track.artist}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setTrackIdx((prev) => (prev + 1) % TRACKS.length)}
                  className="mt-3 inline-flex w-full items-center justify-center gap-1 rounded-[2px] border border-paper/20 px-2 py-1.5 font-mono text-[9px] uppercase tracking-[0.06em] text-paper/80 hover:border-paper/50 hover:text-paper"
                >
                  <span>Next</span>
                  <SkipForward className="h-2.5 w-2.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Bottom token hygiene line */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-paper/10 pt-2 font-mono text-[9px] uppercase tracking-[0.08em] text-paper/50">
              <span>Client token · short-lived scoped</span>
              <span>Simulated preview · no live secrets</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="panel-fade p-4 sm:p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-paper/65">
            Select an outbound URL probe to inspect FastAPI SSRF validation:
          </p>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {PROBE_CASES.map((item) => {
              const selected = item.id === activeProbe.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setProbeId(item.id)}
                  className={cn(
                    "rounded-[2px] border px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.06em] transition-colors duration-150",
                    selected
                      ? item.verdict === "ALLOW"
                        ? "border-[#34d399] bg-[#34d399]/15 text-[#34d399]"
                        : "border-[#f59e0b] bg-[#f59e0b]/15 text-[#f59e0b]"
                      : "border-paper/20 bg-paper/5 text-paper/70 hover:border-paper/50 hover:text-paper"
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="mt-3.5 rounded-[2px] border border-paper/20 bg-[#141c19] p-3.5 font-mono text-[11px]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-paper/10 pb-2.5">
              <span className="break-all text-paper/90">GET {activeProbe.url}</span>
              <span
                className={cn(
                  "inline-flex shrink-0 items-center gap-1.5 rounded-[2px] border px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.08em]",
                  activeProbe.verdict === "ALLOW"
                    ? "border-[#34d399] bg-[#34d399]/15 text-[#34d399]"
                    : "border-[#f59e0b] bg-[#f59e0b]/15 text-[#f59e0b]"
                )}
              >
                {activeProbe.verdict === "ALLOW" ? (
                  <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                ) : (
                  <ShieldAlert className="h-3 w-3" aria-hidden="true" />
                )}
                <span>{activeProbe.code}</span>
              </span>
            </div>

            <div className="mt-2.5 space-y-1.5 text-[10.5px]">
              <p className="text-paper/65">
                <span className="text-paper/40">DNS RESOLVE //</span>{" "}
                {activeProbe.resolved}
              </p>
              <p
                className={
                  activeProbe.verdict === "ALLOW"
                    ? "text-[#a7f3d0]"
                    : "text-[#fde68a]"
                }
              >
                <span className="text-paper/40">GUARD DECISION //</span>{" "}
                {activeProbe.reason}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
