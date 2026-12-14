"use client";

import { useProducts } from "../hooks/useProducts";
import { useCatalogFilters } from "../store/catalogFilters";
import { filterProducts } from "../utils/filterProducts";
import { ProductCard } from "./ProductCard";

/** Owns the four data states: loading, error, empty catalog, and filtered results. */
export function ProductGrid() {
  const products = useProducts();
  const categories = useCatalogFilters((state) => state.categories);
  const query = useCatalogFilters((state) => state.query);
  const maxPriceCents = useCatalogFilters((state) => state.maxPriceCents);

  if (products.isPending) {
    return (
      <div role="status" aria-label="Cargando productos" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="h-80 animate-pulse rounded-2xl bg-line" />
        ))}
      </div>
    );
  }

  if (products.isError) {
    return (
      <div role="alert" className="flex flex-col items-start gap-3 rounded-2xl bg-danger-soft p-4 text-danger">
        <p>No pudimos cargar el menú.</p>
        <button type="button" onClick={() => products.refetch()} className="min-h-11 font-semibold underline">
          Reintentar
        </button>
      </div>
    );
  }

  if (products.data.length === 0) {
    return <p className="text-muted">No hay productos disponibles por ahora.</p>;
  }

  const visible = filterProducts(products.data, { categories, query, maxPriceCents });

  if (visible.length === 0) {
    return <p className="text-muted">No encontramos productos con esos filtros.</p>;
  }

  return (
    <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {visible.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}
