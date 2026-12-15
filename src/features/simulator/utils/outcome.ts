import { RESPONSE_GROUPS } from "../constants";
import type { SimulatedOutcome } from "../store/simulatorStore";

/** Two outcomes are the same when they have the same kind and, for status codes, the same code. */
export function isSameOutcome(a: SimulatedOutcome, b: SimulatedOutcome): boolean {
  if (a.kind !== b.kind) return false;
  if (a.kind === "status" && b.kind === "status") return a.code === b.code;
  return true;
}

export function isFailure(outcome: SimulatedOutcome): boolean {
  return outcome.kind !== "ok";
}

/** Spanish label for the active outcome, as shown in the option grid. */
export function outcomeLabel(outcome: SimulatedOutcome): string {
  const match = RESPONSE_GROUPS.flatMap((group) => group.options).find((option) =>
    isSameOutcome(option.outcome, outcome),
  );
  return match?.label ?? "Desconocido";
}
