import type { Product } from "@/features/products/model/types";

/**
 * Moves favorites to the front. Array.prototype.sort is stable, so products
 * keep their catalog order inside each group.
 */
export function prioritizeFavorites(products: Product[], favoriteIds: readonly string[]): Product[] {
  const favorites = new Set(favoriteIds);
  return [...products].sort((a, b) => Number(favorites.has(b.id)) - Number(favorites.has(a.id)));
}
