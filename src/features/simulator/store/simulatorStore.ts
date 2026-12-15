import { create } from "zustand";
import { MAX_LATENCY_MS } from "../constants";

export type SimulatedOutcome =
  | { kind: "ok" }
  | { kind: "status"; code: number }
  | { kind: "empty" }
  | { kind: "malformed" };

const HAPPY_PATH: SimulatedOutcome = { kind: "ok" };

interface SimulatorState {
  /** What every mocked endpoint answers with, until the user changes it. */
  outcome: SimulatedOutcome;
  latencyMs: number;
  setOutcome: (outcome: SimulatedOutcome) => void;
  setLatencyMs: (latencyMs: number) => void;
  reset: () => void;
}

/**
 * Live switches for the simulated backend. The MSW handlers read this store
 * on every request, so changing it in the panel affects the next call.
 */
export const useSimulatorStore = create<SimulatorState>()((set) => ({
  outcome: HAPPY_PATH,
  latencyMs: 0,
  setOutcome: (outcome) => set({ outcome }),
  setLatencyMs: (latencyMs) => set({ latencyMs: Math.min(Math.max(Math.round(latencyMs), 0), MAX_LATENCY_MS) }),
  reset: () => set({ outcome: HAPPY_PATH, latencyMs: 0 }),
}));
