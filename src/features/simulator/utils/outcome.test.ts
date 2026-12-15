import { describe, it, expect } from "vitest";
import { isFailure, isSameOutcome, outcomeLabel } from "./outcome";

describe("outcome helpers", () => {
  it("compares status codes, not just the kind", () => {
    expect(isSameOutcome({ kind: "status", code: 500 }, { kind: "status", code: 500 })).toBe(true);
    expect(isSameOutcome({ kind: "status", code: 500 }, { kind: "status", code: 503 })).toBe(false);
  });

  it("treats the happy path and damaged bodies as distinct outcomes", () => {
    expect(isSameOutcome({ kind: "ok" }, { kind: "empty" })).toBe(false);
    expect(isFailure({ kind: "ok" })).toBe(false);
    expect(isFailure({ kind: "malformed" })).toBe(true);
  });

  it("labels the active outcome with its option text", () => {
    expect(outcomeLabel({ kind: "status", code: 404 })).toBe("404 No encontrado");
    expect(outcomeLabel({ kind: "empty" })).toBe("Cuerpo vacío");
  });
});
