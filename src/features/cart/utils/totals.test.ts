import { describe, it, expect } from "vitest";
import { computeTotals, TAX_RATE } from "./totals";

describe("computeTotals", () => {
  it("sums price times quantity and adds IVA rounded to whole colones", () => {
    const totals = computeTotals([
      { productId: "1", name: "Pizza", priceCents: 6000, quantity: 2 },
      { productId: "4", name: "Ensalada", priceCents: 1500, quantity: 1 },
    ]);

    expect(totals.subtotalCents).toBe(13500);
    expect(totals.taxCents).toBe(1800);
    expect(totals.totalCents).toBe(15300);
  });

  it("rounds IVA to the nearest colón", () => {
    const totals = computeTotals([{ productId: "2", name: "Mix", priceCents: 851000, quantity: 1 }]);

    expect(totals.taxCents).toBe(110600);
  });

  it("uses Costa Rica's 13% IVA", () => {
    expect(TAX_RATE).toBe(0.13);
  });

  it("returns zeros for an empty cart", () => {
    expect(computeTotals([])).toEqual({ subtotalCents: 0, taxCents: 0, totalCents: 0 });
  });
});
