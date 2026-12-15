import { http, HttpResponse } from "msw";
import { productFixtures, stockFor } from "./fixtures";
import { simulateRequest } from "./simulate";

/**
 * Simulated backend. Every endpoint goes through simulateRequest, so the HTTP
 * simulator panel can break any of them on demand.
 */
export const handlers = [
  http.get("*/products", ({ request }) =>
    simulateRequest(request, () => HttpResponse.json(productFixtures)),
  ),

  http.get("*/inventory/:id", ({ request, params }) =>
    simulateRequest(request, () => {
      const productId = Number(params.id);
      if (!productFixtures.some((p) => p.id === productId)) {
        return new HttpResponse(null, { status: 404 });
      }
      return HttpResponse.json({ productId, stock: stockFor(productId) });
    }),
  ),

  http.post("*/orders", ({ request }) =>
    simulateRequest(request, () =>
      HttpResponse.json({ orderId: `ORD-${Date.now().toString(36).toUpperCase()}` }, { status: 201 }),
    ),
  ),
];
