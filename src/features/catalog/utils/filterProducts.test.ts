import { describe, it, expect } from "vitest";
import { filterProducts, hasActiveFilters } from "./filterProducts";
import type { Product } from "@/features/products/model/types";

const products: Product[] = [
  { id: "1", name: "Onion Pizza", priceCents: 650000, description: "", category: "pizza", imageUrl: "", rating: 5 },
  { id: "2", name: "Mix Veg", priceCents: 851000, description: "", category: "fideos", imageUrl: "", rating: 3.5 },
  { id: "3", name: "Salad", priceCents: 150000, description: "", category: "ensaladas", imageUrl: "", rating: 4.6 },
];

const none = { categories: [], query: "", minPriceCents: null, maxPriceCents: null, minRating: 0, onlyFavorites: false };

describe("filterProducts", () => {
  it("returns everything when no filter is set", () => {
    expect(filterProducts(products, none, [])).toHaveLength(3);
  });

  it("keeps products from any of the selected categories", () => {
    const result = filterProducts(products, { ...none, categories: ["pizza", "ensaladas"] }, []);

    expect(result.map((p) => p.name)).toEqual(["Onion Pizza", "Salad"]);
  });

  it("applies the price range, including the bounds themselves", () => {
    const result = filterProducts(products, { ...none, minPriceCents: 150000, maxPriceCents: 650000 }, []);

    expect(result.map((p) => p.name)).toEqual(["Onion Pizza", "Salad"]);
  });

  it("keeps only products at or above the minimum rating", () => {
    const result = filterProducts(products, { ...none, minRating: 4 }, []);

    expect(result.map((p) => p.name)).toEqual(["Onion Pizza", "Salad"]);
  });

  it("keeps only favorites when the favorites filter is on", () => {
    const result = filterProducts(products, { ...none, onlyFavorites: true }, ["3"]);

    expect(result.map((p) => p.name)).toEqual(["Salad"]);
  });

  it("matches the query against names, ignoring case and surrounding spaces", () => {
    const result = filterProducts(products, { ...none, query: "  ONION " }, []);

    expect(result.map((p) => p.name)).toEqual(["Onion Pizza"]);
  });

  it("combines the filters", () => {
    expect(filterProducts(products, { ...none, categories: ["fideos"], query: "pizza" }, [])).toEqual([]);
  });
});

describe("hasActiveFilters", () => {
  it("ignores the search text", () => {
    expect(hasActiveFilters({ ...none })).toBe(false);
  });

  it("is true when any real filter is set", () => {
    expect(hasActiveFilters({ ...none, minRating: 3 })).toBe(true);
    expect(hasActiveFilters({ ...none, onlyFavorites: true })).toBe(true);
  });
});
