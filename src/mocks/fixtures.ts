import type { ApiProduct } from "@/features/products/api/types";

/**
 * Fixture catalog in the FakeStoreAPI response shape.
 * Names match the restaurant mockup so the demo looks realistic. Only this
 * file and the adapter decide what the data looks like; components never see it.
 */
/** Prices are whole colones (₡). */
export const productFixtures: ApiProduct[] = [
  { id: 1, title: "Pizza de cebolla", price: 6500, description: "Con cebolla, queso y aceitunas", category: "pizza", image: "/food/pizza-de-cebolla.jpg", rating: { rate: 5.0, count: 120 } },
  { id: 2, title: "Fideos con verduras", price: 8510, description: "Fideos salteados con vegetales frescos", category: "fideos", image: "/food/fideos-con-verduras.jpg", rating: { rate: 4.8, count: 98 } },
  { id: 3, title: "Sopa de fideos", price: 5000, description: "Caldo casero con fideos y pollo", category: "fideos", image: "/food/sopa-de-fideos.jpg", rating: { rate: 4.9, count: 75 } },
  { id: 4, title: "Ensalada fresca", price: 1500, description: "Lechuga, tomate, pepino y aderezo de la casa", category: "ensaladas", image: "/food/ensalada-fresca.jpg", rating: { rate: 4.6, count: 40 } },
  { id: 5, title: "Shorba de mariscos", price: 6550, description: "Mariscos del día en caldo de tomate", category: "mariscos", image: "/food/shorba-de-mariscos.jpg", rating: { rate: 4.7, count: 33 } },
  { id: 6, title: "Pastel de maíz", price: 4500, description: "Dulce de maíz con crema y canela", category: "postres", image: "/food/pastel-de-maiz.jpg", rating: { rate: 4.4, count: 61 } },
];

/**
 * Deterministic stock per product id, so the same product is always in
 * stock (or sold out) across runs. Product 5 is sold out: (5 * 3) % 5 === 0.
 */
export function stockFor(productId: number): number {
  return (productId * 3) % 5;
}
