"use client";

import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw, SkipForward } from "lucide-react";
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
    resolved: "94.130.142.35 (public unicast)",
    verdict: "ALLOW",
    code: "200 OK",
    reason: "Public IP verified, HTTPS scheme allowed, redirects checked.",
  },
  {
    id: "loopback",
    label: "Localhost",
    url: "http://127.0.0.1:8000/admin",
    resolved: "127.0.0.1 (RFC 1122 loopback)",
    verdict: "BLOCK",
    code: "403 BLOCKED",
    reason: "Denied pre-connect: loopback range 127.0.0.0/8 is blocked.",
  },
  {
    id: "metadata",
    label: "Cloud Metadata",
    url: "http://169.254.169.254/latest/meta-data",
    resolved: "169.254.169.254 (link-local)",
    verdict: "BLOCK",
    code: "403 BLOCKED",
    reason: "Denied pre-connect: link-local range 169.254.0.0/16 is blocked.",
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
    <div className="min-w-0 border border-white/15 bg-surface">
      {/* Sub-mode switcher */}
      <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-2.5">
        <div className="flex items-center gap-5 font-mono text-[10px] uppercase tracking-[0.12em]">
          <button
            type="button"
            onClick={() => setMode("display")}
            className={cn(
              "transition-colors",
              mode === "display" ? "text-ink" : "text-ink-dim hover:text-ink-muted"
            )}
          >
            {mode === "display" ? "● Desk Display" : "Desk Display"}
          </button>
          <button
            type="button"
            onClick={() => setMode("ssrf")}
            className={cn(
              "transition-colors",
              mode === "ssrf" ? "text-accent" : "text-ink-dim hover:text-ink-muted"
            )}
          >
            {mode === "ssrf" ? "● SSRF Guard" : "SSRF Guard"}
          </button>
        </div>
        <span className="hidden font-mono text-[9.5px] uppercase tracking-[0.1em] text-ink-dim sm:inline">
          Simulated
        </span>
      </div>

      {mode === "display" ? (
        <div className="panel-fade grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {/* Meeting */}
          <div className="flex flex-col justify-between p-4">
            <div>
              <p
                className={cn(
                  "font-mono text-[9.5px] uppercase tracking-[0.12em]",
                  joined ? "text-accent" : "text-ink-muted"
                )}
              >
                {joined ? "In Call · Active" : "Next · 04 min"}
              </p>
              <p className="mt-1.5 font-display text-[19px] font-semibold text-ink">
                Weekly Sync
              </p>
              <p className="mt-0.5 font-mono text-[10px] text-ink-dim">
                Pre-call view
              </p>
            </div>
            <button
              type="button"
              onClick={() => setJoined((prev) => !prev)}
              className={cn(
                "mt-4 w-full px-3 py-2 font-mono text-[10px] uppercase tracking-[0.1em] transition-opacity hover:opacity-85",
                joined
                  ? "border border-white/25 text-ink"
                  : "bg-ink text-canvas"
              )}
            >
              {joined ? "Leave Call" : "One-tap Join"}
            </button>
          </div>

          {/* Focus Timer */}
          <div className="flex flex-col justify-between p-4">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-ink-muted">
              Focus Timer
            </p>
            <p className="my-2 font-mono text-[28px] font-medium leading-none tracking-[-0.02em] tabular-nums text-ink">
              {formatTimer(secondsLeft)}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setTimerRunning((prev) => !prev)}
                className="inline-flex flex-1 items-center justify-center gap-1.5 border border-white/20 px-2 py-2 font-mono text-[9.5px] uppercase tracking-[0.08em] text-ink hover:border-white/50"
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
                className="inline-flex items-center justify-center border border-white/15 px-2.5 py-2 text-ink-muted hover:border-white/40 hover:text-ink"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Spotify */}
          <div className="flex flex-col justify-between p-4">
            <div>
              <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-ink-muted">
                Spotify · Short-lived
              </p>
              <p className="mt-1.5 truncate font-display text-[16px] font-semibold text-ink">
                {track.title}
              </p>
              <p className="truncate font-mono text-[10px] text-ink-dim">
                {track.artist}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setTrackIdx((prev) => (prev + 1) % TRACKS.length)}
              className="mt-4 inline-flex w-full items-center justify-center gap-1.5 border border-white/15 px-3 py-2 font-mono text-[9.5px] uppercase tracking-[0.1em] text-ink-muted hover:border-white/40 hover:text-ink"
            >
              <span>Next Track</span>
              <SkipForward className="h-3 w-3" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : (
        <div className="panel-fade p-4 sm:p-5">
          <div className="flex flex-wrap gap-4 border-b border-white/10 pb-3 font-mono text-[10px] uppercase tracking-[0.1em]">
            {PROBE_CASES.map((item) => {
              const selected = item.id === activeProbe.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setProbeId(item.id)}
                  className={cn(
                    "transition-colors",
                    selected
                      ? item.verdict === "ALLOW"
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

          <div className="mt-4 font-mono text-[11px] space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="break-all text-ink">GET {activeProbe.url}</span>
              <span
                className={cn(
                  "shrink-0 text-[10px] font-medium uppercase tracking-[0.1em]",
                  activeProbe.verdict === "ALLOW" ? "text-ink" : "text-accent"
                )}
              >
                {activeProbe.code}
              </span>
            </div>
            <p className="text-[10.5px] text-ink-dim">
              DNS: {activeProbe.resolved}
            </p>
            <p
              className={cn(
                "text-[11px]",
                activeProbe.verdict === "ALLOW" ? "text-ink-muted" : "text-accent"
              )}
            >
              {activeProbe.reason}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
