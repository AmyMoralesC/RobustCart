import { describe, it, expect, beforeEach } from "vitest";
import { useFavorites } from "./favorites";

beforeEach(() => {
  useFavorites.setState({ ids: [] });
});

describe("useFavorites", () => {
  it("adds a product on the first toggle and removes it on the second", () => {
    useFavorites.getState().toggle("3");
    expect(useFavorites.getState().ids).toEqual(["3"]);

    useFavorites.getState().toggle("3");
    expect(useFavorites.getState().ids).toEqual([]);
  });
});
