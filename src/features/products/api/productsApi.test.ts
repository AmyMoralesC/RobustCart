import { describe, it, expect } from "vitest";
import { http, HttpResponse } from "msw";
import { server } from "@/mocks/server";
import { fetchProducts, ApiError } from "./productsApi";

describe("fetchProducts", () => {
  it("returns products mapped to the internal model on success", async () => {
    const products = await fetchProducts();

    expect(products.length).toBeGreaterThan(0);
    expect(products[0]).toMatchObject({ id: expect.any(String), priceCents: expect.any(Number) });
  });

  it("throws an ApiError carrying the HTTP status when the server fails", async () => {
    server.use(
      http.get("*/products", () => new HttpResponse(null, { status: 500 })),
    );

    await expect(fetchProducts()).rejects.toMatchObject({
      name: "ApiError",
      status: 500,
    });
  });

  it("rejects an empty body instead of silently returning no products", async () => {
    server.use(http.get("*/products", () => new HttpResponse("", { status: 200 })));

    await expect(fetchProducts()).rejects.toBeInstanceOf(ApiError);
  });
});
