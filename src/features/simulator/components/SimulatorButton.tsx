"use client";

import { Activity } from "lucide-react";
import { useSidePanel } from "@/features/layout/store/sidePanelStore";
import { useSimulatorStore } from "../store/simulatorStore";
import { isFailure } from "../utils/outcome";

/** Opens the HTTP simulator tab. A dot shows when the backend is set to fail. */
export function SimulatorButton() {
  const togglePanel = useSidePanel((state) => state.togglePanel);
  const failing = useSimulatorStore((state) => isFailure(state.outcome));

  return (
    <button
      type="button"
      onClick={() => togglePanel("simulator")}
      aria-label={failing ? "Simulador HTTP, respuesta de error activa" : "Simulador HTTP"}
      className="relative flex size-12 shrink-0 items-center justify-center rounded-xl border border-line bg-card text-ink shadow-sm transition-colors hover:border-brand"
    >
      <Activity aria-hidden="true" size={20} />
      {failing ? (
        <span aria-hidden="true" className="absolute -right-1 -top-1 size-3.5 rounded-full bg-danger ring-2 ring-surface" />
      ) : null}
    </button>
  );
}
