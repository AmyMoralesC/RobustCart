import type { ApiProduct } from "@/features/products/api/types";

/**
 * Fixture catalog in the FakeStoreAPI response shape.
 * Names match the restaurant mockup so the demo looks realistic. Only this
 * file and the adapter decide what the data looks like; components never see it.
 */
export const productFixtures: ApiProduct[] = [
  { id: 1, title: "Onion Pizza", price: 60, description: "With onion, cheese, olives and more", category: "pizza", image: "/food/pizza.png", rating: { rate: 5.0, count: 120 } },
  { id: 2, title: "Mix Veg", price: 85.1, description: "With onion, cheese, olives and more", category: "noodle", image: "/food/mix-veg.png", rating: { rate: 5.0, count: 98 } },
  { id: 3, title: "Noodle Soup", price: 50, description: "With onion, cheese, olives and more", category: "noodle", image: "/food/noodle-soup.png", rating: { rate: 5.0, count: 75 } },
  { id: 4, title: "Salad", price: 15, description: "With onion, cheese, olives and more", category: "salad", image: "/food/salad.png", rating: { rate: 5.0, count: 40 } },
  { id: 5, title: "Makai Shorba", price: 65.5, description: "With onion, cheese, olives and more", category: "sea food", image: "/food/shorba.png", rating: { rate: 5.0, count: 33 } },
  { id: 6, title: "Egg Corn", price: 45, description: "With onion, cheese, olives and more", category: "sea food", image: "/food/egg-corn.png", rating: { rate: 5.0, count: 61 } },
];

/**
 * Deterministic stock per product id, so the same product is always in
 * stock (or sold out) across runs. Product 5 is sold out: (5 * 3) % 5 === 0.
 */
export function stockFor(productId: number): number {
  return (productId * 3) % 5;
}
