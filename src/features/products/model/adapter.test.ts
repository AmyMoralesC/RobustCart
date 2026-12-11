import { describe, it, expect } from "vitest";
import { toProduct } from "../api/adapter";
import type { ApiProduct } from "../api/types";

const apiFixture: ApiProduct = {
  id: 7,
  title: "Onion Pizza",
  price: 60,
  description: "With onion, cheese, olives and more",
  category: "pizza",
  image: "https://example.com/pizza.png",
  rating: { rate: 4.8, count: 120 },
};

describe("toProduct (adapter)", () => {
  it("maps the external API shape to the internal Product model", () => {
    const product = toProduct(apiFixture);

    expect(product).toEqual({
      id: "7",
      name: "Onion Pizza",
      priceCents: 6000,
      description: "With onion, cheese, olives and more",
      category: "pizza",
      imageUrl: "https://example.com/pizza.png",
      rating: 4.8,
    });
  });

  it("converts price to integer cents so money math never uses floats", () => {
    const product = toProduct({ ...apiFixture, price: 19.99 });

    expect(product.priceCents).toBe(1999);
  });

  it("does not leak API-only fields into the internal model", () => {
    const product = toProduct(apiFixture);

    expect(product).not.toHaveProperty("title");
    expect(product).not.toHaveProperty("image");
    expect(product).not.toHaveProperty("rating.count");
  });
});
