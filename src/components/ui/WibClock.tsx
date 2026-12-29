import { Clock } from "@boxicons/react/Clock";
import { useWibClock } from "../../hooks/useWibClock";

interface WibClockProps {
  compact?: boolean;
  bare?: boolean;
}

/**
 * Isolated realtime WIB clock leaf component so 1-second ticks never re-render the Navbar shell.
 */
function WibClock({ compact = false, bare = false }: WibClockProps) {
  const currentTime = useWibClock();

  if (bare) {
    return (
      <div className="inline-flex items-center gap-2 font-mono text-xs font-medium tabular-nums text-slate-100">
        <Clock
          width={14}
          height={14}
          aria-hidden="true"
          className="text-sky-400"
        />
        <time>{currentTime}</time>
      </div>
    );
  }

  return (
    <div
      aria-label="Waktu saat ini"
      className={
        compact
          ? "inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/25 px-2 py-1 font-mono text-[10px] font-medium tabular-nums text-slate-100"
          : "inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/25 px-3 py-1.5 font-mono text-xs font-medium tabular-nums text-slate-100"
      }
    >
      <Clock
        width={compact ? 12 : 14}
        height={compact ? 12 : 14}
        aria-hidden="true"
        className="shrink-0 text-sky-400"
      />
      <time>{currentTime}</time>
    </div>
  );
}

export default WibClock;
