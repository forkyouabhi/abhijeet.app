import { cn } from "@/lib/utils";

const TICKER_ITEMS = [
  { code: "01", text: "KANTO · LIVE SAAS", tone: "pine" },
  { code: "01+", text: "PULSETRACK · ZERO-MOCK MOBILE", tone: "amber" },
  { code: "02", text: "PRIOTOOL · TERADATA MIDDLEWARE", tone: "ink" },
  { code: "03", text: "NWMO · ZIA AI ROUTING", tone: "amber" },
  { code: "CO-OP", text: "PCL CONSTRUCTORS · IT", tone: "pine" },
  { code: "EDU", text: "LAKEHEAD CS · MAY 2028", tone: "ink" },
] as const;

export function TelemetryTicker({ paused = false }: { paused?: boolean }) {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div
      aria-label="Systems ticker"
      className={cn(
        "telemetry-marquee-wrap overflow-x-clip border-t border-ink/20 bg-obsidian text-paper",
        paused && "ambient-paused"
      )}
    >
      <div className="telemetry-marquee flex w-max items-center py-2.5">
        {repeated.map((item, idx) => (
          <div
            key={`${item.code}-${idx}`}
            aria-hidden={idx >= TICKER_ITEMS.length}
            className="flex shrink-0 items-center gap-3 px-6 font-mono text-[10px] uppercase tracking-[0.14em]"
          >
            <span
              className={cn(
                "inline-block h-1.5 w-1.5",
                item.tone === "pine"
                  ? "bg-[#34d399]"
                  : item.tone === "amber"
                  ? "bg-[#f59e0b]"
                  : "bg-paper/60"
              )}
            />
            <span className="text-paper/55 tabular-nums">{item.code}</span>
            <span className="font-medium text-paper">{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
