import { describe, it, expect } from "vitest";
import { http, HttpResponse } from "msw";
import { submitOrder } from "./ordersApi";
import { ApiError } from "@/lib/api-error";
import { server } from "@/mocks/server";

const payload = { items: [{ productId: 1, quantity: 2 }], orderType: "dine_in" as const, paymentMethod: "efectivo" as const };

describe("submitOrder", () => {
  it("returns the order id the server assigns", async () => {
    await expect(submitOrder(payload)).resolves.toMatchObject({ orderId: expect.stringMatching(/^ORD-/) });
  });

  it("throws ApiError with the status on a server error", async () => {
    server.use(http.post("*/orders", () => new HttpResponse(null, { status: 502 })));

    await expect(submitOrder(payload)).rejects.toMatchObject({ name: "ApiError", status: 502 });
  });

  it("rejects a 200 with an empty body", async () => {
    server.use(http.post("*/orders", () => new HttpResponse("", { status: 200 })));

    await expect(submitOrder(payload)).rejects.toBeInstanceOf(ApiError);
  });

  it("rejects a 200 whose body is not the expected shape", async () => {
    server.use(http.post("*/orders", () => HttpResponse.json({ ok: true }, { status: 200 })));

    await expect(submitOrder(payload)).rejects.toBeInstanceOf(ApiError);
  });
});
