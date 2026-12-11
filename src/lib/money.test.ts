import { describe, it, expect } from "vitest";
import { formatCents } from "./money";

describe("formatCents", () => {
  it("formats integer cents as a dollar amount with two decimals", () => {
    expect(formatCents(6000)).toBe("$60.00");
    expect(formatCents(8510)).toBe("$85.10");
  });

  it("never drops the cents for whole amounts", () => {
    expect(formatCents(1500)).toBe("$15.00");
  });
});
