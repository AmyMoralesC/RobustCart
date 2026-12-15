import { describe, it, expect } from "vitest";
import { fetchStock } from "./inventoryApi";
import { ApiError } from "@/lib/api-error";
import { server } from "@/mocks/server";
import { http, HttpResponse } from "msw";

describe("fetchStock", () => {
  it("returns the units in stock for a product", async () => {
    await expect(fetchStock(1)).resolves.toBe(3);
  });

  it("throws ApiError with the HTTP status on a 404", async () => {
    server.use(http.get("*/inventory/:id", () => new HttpResponse(null, { status: 404 })));

    await expect(fetchStock(999)).rejects.toMatchObject({ name: "ApiError", status: 404 });
    await expect(fetchStock(999)).rejects.toBeInstanceOf(ApiError);
  });
});
