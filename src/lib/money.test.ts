import { describe, it, expect } from "vitest";
import { formatCents } from "./money";

describe("formatCents", () => {
  it("formats minor units as colones with the colón sign and a thousands separator", () => {
    expect(formatCents(650000)).toMatch(/₡\s?6\D?500/);
  });

  it("shows no decimals, because totals are whole colones", () => {
    expect(formatCents(1600)).toMatch(/₡\s?16$/);
  });
});
