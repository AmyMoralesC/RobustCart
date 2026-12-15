"use client";

import { useSimulatorStore } from "../store/simulatorStore";
import { outcomeLabel } from "../utils/outcome";
import { LatencyControl } from "./LatencyControl";
import { RequestLog } from "./RequestLog";
import { ResponseGroups } from "./ResponseGroups";

/**
 * Body of the simulator tab. Changes apply to the next request, so the user
 * can break a checkout in the middle of the demo and watch the app recover.
 */
export function SimulatorContent() {
  const outcome = useSimulatorStore((state) => state.outcome);
  const latencyMs = useSimulatorStore((state) => state.latencyMs);
  const setOutcome = useSimulatorStore((state) => state.setOutcome);
  const setLatencyMs = useSimulatorStore((state) => state.setLatencyMs);
  const reset = useSimulatorStore((state) => state.reset);

  return (
    <div className="no-scrollbar flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-5 pb-5 pt-1.5">
      <div className="flex items-center justify-between gap-3 rounded-2xl bg-surface p-4">
        <div className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-wide text-muted">Respuesta activa</p>
          <p className="font-semibold leading-snug text-ink">{outcomeLabel(outcome)}</p>
        </div>
        <button
          type="button"
          onClick={reset}
          className="h-11 shrink-0 rounded-xl px-3 text-sm font-semibold text-brand ring-1 ring-line hover:ring-brand"
        >
          Restablecer
        </button>
      </div>

      <p className="text-sm text-muted">Elige qué responde el backend. Aplica a la siguiente petición.</p>

      <ResponseGroups value={outcome} onSelect={setOutcome} />
      <LatencyControl value={latencyMs} onChange={setLatencyMs} />
      <RequestLog />
    </div>
  );
}
