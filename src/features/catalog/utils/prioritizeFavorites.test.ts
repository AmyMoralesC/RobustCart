import { describe, it, expect } from "vitest";
import { prioritizeFavorites } from "./prioritizeFavorites";
import type { Product } from "@/features/products/model/types";

const make = (id: string): Product => ({
  id, name: `Plato ${id}`, priceCents: 1000, description: "", category: "pizza", imageUrl: "", rating: 5,
});

describe("prioritizeFavorites", () => {
  it("moves favorites to the front", () => {
    const result = prioritizeFavorites([make("1"), make("2"), make("3")], ["3"]);

    expect(result.map((p) => p.id)).toEqual(["3", "1", "2"]);
  });

  it("keeps the catalog order inside the favorite and non-favorite groups", () => {
    const result = prioritizeFavorites([make("1"), make("2"), make("3"), make("4")], ["4", "2"]);

    expect(result.map((p) => p.id)).toEqual(["2", "4", "1", "3"]);
  });

  it("does not mutate the input array", () => {
    const input = [make("1"), make("2")];
    prioritizeFavorites(input, ["2"]);

    expect(input.map((p) => p.id)).toEqual(["1", "2"]);
  });
});
