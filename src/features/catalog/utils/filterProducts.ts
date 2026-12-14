import type { Product } from "@/features/products/model/types";

export interface ProductFilter {
  /** Empty means every category. Multiple values are combined with OR. */
  categories: string[];
  query: string;
  maxPriceCents: number | null;
}

/** Pure filter: no React, so the rules are easy to test and reuse. */
export function filterProducts(products: Product[], { categories, query, maxPriceCents }: ProductFilter): Product[] {
  const needle = query.trim().toLowerCase();

  return products.filter((product) => {
    if (categories.length > 0 && !categories.includes(product.category)) return false;
    if (maxPriceCents !== null && product.priceCents > maxPriceCents) return false;
    if (needle !== "" && !product.name.toLowerCase().includes(needle)) return false;
    return true;
  });
}
