import { describe, it, expect } from "vitest";
import { ApiError } from "@/lib/api-error";
import { failureNotice, successNotice } from "./orderNotices";

describe("failureNotice", () => {
  it("explains a 403 as an authorization problem", () => {
    expect(failureNotice(new ApiError("x", 403)).description).toMatch(/no estás autorizado/i);
  });

  it("gives each status its own title", () => {
    expect(failureNotice(new ApiError("x", 429)).title).not.toBe(failureNotice(new ApiError("x", 500)).title);
  });

  it("treats a damaged 200 as an incomplete confirmation, not as a network problem", () => {
    expect(failureNotice(new ApiError("x", 200)).title).toBe("Confirmación incompleta");
  });

  it("reports a network failure (no ApiError) as lost connection", () => {
    expect(failureNotice(new TypeError("Failed to fetch")).title).toBe("Sin conexión");
  });

  it("always reassures the user that the cart is kept", () => {
    expect(failureNotice(new ApiError("x", 500)).description).toMatch(/carrito sigue guardado/i);
  });
});

describe("successNotice", () => {
  it("summarises items, total and payment method", () => {
    const copy = successNotice({ itemCount: 2, totalCents: 1360000, paymentMethod: "debito", orderType: "dine_in" });
    expect(copy.title).toBe("Pedido confirmado");
    expect(copy.description).toMatch(/2 productos.*Débito/);
  });
});
