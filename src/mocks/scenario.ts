/**
 * Runtime switches that control how the simulated backend misbehaves.
 * Tests set these per case; the HTTP simulator panel will set them live.
 */
export interface Scenario {
  /** When set, every inventory request returns this HTTP status. */
  status: number | null;
  /** Milliseconds to wait before responding. 0 means no delay. */
  latencyMs: number;
  /** When true, a 200 response is returned with an empty body. */
  emptyBody: boolean;
}

export const scenario: Scenario = { status: null, latencyMs: 0, emptyBody: false };

/** Product ids requested from the inventory endpoint, in order. Used to assert request counts. */
export const inventoryRequests: number[] = [];

export function resetScenario(): void {
  scenario.status = null;
  scenario.latencyMs = 0;
  scenario.emptyBody = false;
  inventoryRequests.length = 0;
}
