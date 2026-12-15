import { delay, HttpResponse } from "msw";
import { STATUS_TEXT } from "@/features/simulator/constants";
import { useRequestLog } from "@/features/simulator/store/requestLog";
import { useSimulatorStore, type SimulatedOutcome } from "@/features/simulator/store/simulatorStore";

/**
 * Runs one request through the simulator: optional latency first, then the
 * configured failure or the real fixture response. Every request is logged,
 * so the panel shows what the app actually received.
 */
export async function simulateRequest(
  request: Request,
  respond: () => Response | Promise<Response>,
): Promise<Response> {
  const { outcome, latencyMs } = useSimulatorStore.getState();
  if (latencyMs > 0) await delay(latencyMs);

  const response = failureResponse(outcome) ?? (await respond());

  useRequestLog.getState().record({
    method: request.method,
    path: new URL(request.url).pathname,
    status: response.status,
    note: damageNote(outcome),
  });

  return response;
}

function failureResponse(outcome: SimulatedOutcome): Response | null {
  switch (outcome.kind) {
    case "ok":
      return null;
    case "status":
      return HttpResponse.json(
        { error: STATUS_TEXT[outcome.code] ?? "Error", status: outcome.code },
        { status: outcome.code },
      );
    case "empty":
      return new HttpResponse("", { status: 200 });
    case "malformed":
      return new HttpResponse('{"items": [', {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
  }
}

function damageNote(outcome: SimulatedOutcome): string | undefined {
  if (outcome.kind === "empty") return "cuerpo vacío";
  if (outcome.kind === "malformed") return "JSON inválido";
  return undefined;
}
