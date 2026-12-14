import { describe, it, expect } from "vitest";
import { filterProducts } from "./filterProducts";
import type { Product } from "@/features/products/model/types";

const products: Product[] = [
  { id: "1", name: "Onion Pizza", priceCents: 650000, description: "", category: "pizza", imageUrl: "", rating: 5 },
  { id: "2", name: "Mix Veg", priceCents: 851000, description: "", category: "fideos", imageUrl: "", rating: 5 },
  { id: "3", name: "Salad", priceCents: 150000, description: "", category: "ensaladas", imageUrl: "", rating: 5 },
];

const none = { categories: [], query: "", maxPriceCents: null };

describe("filterProducts", () => {
  it("returns everything when no filter is set", () => {
    expect(filterProducts(products, none)).toHaveLength(3);
  });

  it("keeps products from any of the selected categories", () => {
    const result = filterProducts(products, { ...none, categories: ["pizza", "ensaladas"] });

    expect(result.map((p) => p.name)).toEqual(["Onion Pizza", "Salad"]);
  });

  it("drops products above the price limit and keeps the ones at the limit", () => {
    const result = filterProducts(products, { ...none, maxPriceCents: 650000 });

    expect(result.map((p) => p.name)).toEqual(["Onion Pizza", "Salad"]);
  });

  it("matches the query against names, ignoring case and surrounding spaces", () => {
    const result = filterProducts(products, { ...none, query: "  ONION " });

    expect(result.map((p) => p.name)).toEqual(["Onion Pizza"]);
  });

  it("combines category, price and query", () => {
    expect(filterProducts(products, { categories: ["fideos"], query: "pizza", maxPriceCents: 900000 })).toEqual([]);
  });
});
