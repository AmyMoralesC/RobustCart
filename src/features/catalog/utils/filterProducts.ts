import type { Product } from "@/features/products/model/types";

export interface ProductFilter {
  /** Empty means every category. Several values are combined with OR. */
  categories: string[];
  query: string;
  minPriceCents: number | null;
  maxPriceCents: number | null;
  minRating: number;
  onlyFavorites: boolean;
}

export type FilterCriteria = Omit<ProductFilter, "query">;

/** Pure filter: no React, so the rules are easy to test and reuse. */
export function filterProducts(
  products: Product[],
  filter: ProductFilter,
  favoriteIds: readonly string[],
): Product[] {
  const needle = filter.query.trim().toLowerCase();

  return products.filter((product) => {
    if (filter.categories.length > 0 && !filter.categories.includes(product.category)) return false;
    if (filter.minPriceCents !== null && product.priceCents < filter.minPriceCents) return false;
    if (filter.maxPriceCents !== null && product.priceCents > filter.maxPriceCents) return false;
    if (product.rating < filter.minRating) return false;
    if (filter.onlyFavorites && !favoriteIds.includes(product.id)) return false;
    if (needle !== "" && !product.name.toLowerCase().includes(needle)) return false;
    return true;
  });
}

/** True when any filter other than the search text is set. */
export function hasActiveFilters(filter: FilterCriteria): boolean {
  return (
    filter.categories.length > 0 ||
    filter.minPriceCents !== null ||
    filter.maxPriceCents !== null ||
    filter.minRating > 0 ||
    filter.onlyFavorites
  );
}
