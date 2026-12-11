import { http, HttpResponse, delay } from "msw";
import { productFixtures, stockFor } from "./fixtures";
import { inventoryRequests, scenario } from "./scenario";

/**
 * Simulated backend. Happy path by default; the scenario object switches
 * latency, status codes and empty bodies on demand.
 */
export const handlers = [
  http.get("*/products", () => HttpResponse.json(productFixtures)),

  http.get("*/inventory/:id", async ({ params }) => {
    const productId = Number(params.id);
    inventoryRequests.push(productId);

    if (scenario.latencyMs > 0) await delay(scenario.latencyMs);
    if (scenario.status !== null) return new HttpResponse(null, { status: scenario.status });
    if (scenario.emptyBody) return new HttpResponse("", { status: 200 });
    if (!productFixtures.some((p) => p.id === productId)) {
      return new HttpResponse(null, { status: 404 });
    }

    return HttpResponse.json({ productId, stock: stockFor(productId) });
  }),
];
