import type { Product } from "@/features/products/model/types";

export interface ProductFilter {
  /** Category to keep, or null for all categories. */
  category: string | null;
  /** Free-text search against product names. */
  query: string;
}

/** Pure filter: no React, so it is trivial to test and reuse. */
export function filterProducts(products: Product[], { category, query }: ProductFilter): Product[] {
  const needle = query.trim().toLowerCase();

  return products.filter((product) => {
    if (category !== null && product.category !== category) return false;
    if (needle !== "" && !product.name.toLowerCase().includes(needle)) return false;
    return true;
  });
}
