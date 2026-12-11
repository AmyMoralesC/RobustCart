import { describe, it, expect } from "vitest";
import { filterProducts } from "./filterProducts";
import type { Product } from "@/features/products/model/types";

const products: Product[] = [
  { id: "1", name: "Onion Pizza", priceCents: 6000, description: "", category: "pizza", imageUrl: "", rating: 5 },
  { id: "2", name: "Mix Veg", priceCents: 8510, description: "", category: "noodle", imageUrl: "", rating: 5 },
  { id: "3", name: "Salad", priceCents: 1500, description: "", category: "salad", imageUrl: "", rating: 5 },
];

describe("filterProducts", () => {
  it("returns everything when no category or query is set", () => {
    expect(filterProducts(products, { category: null, query: "" })).toHaveLength(3);
  });

  it("keeps only the selected category", () => {
    const result = filterProducts(products, { category: "pizza", query: "" });

    expect(result.map((p) => p.name)).toEqual(["Onion Pizza"]);
  });

  it("matches the query against names, ignoring case and surrounding spaces", () => {
    const result = filterProducts(products, { category: null, query: "  ONION " });

    expect(result.map((p) => p.name)).toEqual(["Onion Pizza"]);
  });

  it("combines category and query", () => {
    expect(filterProducts(products, { category: "noodle", query: "pizza" })).toEqual([]);
  });
});
