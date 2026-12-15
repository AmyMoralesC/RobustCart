import { LATENCY_STEP_MS, MAX_LATENCY_MS } from "../constants";

interface LatencyControlProps {
  value: number;
  onChange: (latencyMs: number) => void;
}

/** Artificial delay for every request. Useful to see loading states and cancellation in action. */
export function LatencyControl({ value, onChange }: LatencyControlProps) {
  return (
    <div className="flex flex-col gap-2 rounded-2xl bg-surface p-4">
      <div className="flex items-center justify-between">
        <label htmlFor="simulator-latency" className="text-sm font-semibold text-ink">
          Latencia
        </label>
        <output htmlFor="simulator-latency" className="text-sm font-bold tabular-nums text-ink">
          {value === 0 ? "Sin demora" : `${(value / 1000).toFixed(1)} s`}
        </output>
      </div>
      <input
        id="simulator-latency"
        type="range"
        min={0}
        max={MAX_LATENCY_MS}
        step={LATENCY_STEP_MS}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="h-11 w-full accent-brand"
      />
    </div>
  );
}
