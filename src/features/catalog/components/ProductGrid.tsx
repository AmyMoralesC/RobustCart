"use client";

import { useVisibleProducts } from "../hooks/useVisibleProducts";
import { ProductCard } from "./ProductCard";

/** Owns the four data states: loading, error, empty catalog, and filtered results. */
export function ProductGrid() {
  const { catalog, visible } = useVisibleProducts();

  if (catalog.isPending) {
    return (
      <div role="status" aria-label="Cargando productos" className="grid gap-5 sm:grid-cols-2 2xl:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="h-80 animate-pulse rounded-2xl bg-line" />
        ))}
      </div>
    );
  }

  if (catalog.isError) {
    return (
      <div role="alert" className="flex flex-col items-start gap-3 rounded-2xl bg-danger-soft p-4 text-danger">
        <p>No pudimos cargar el menú.</p>
        <button type="button" onClick={() => catalog.refetch()} className="min-h-11 font-semibold underline">
          Reintentar
        </button>
      </div>
    );
  }

  if (catalog.data.length === 0) {
    return <p className="text-muted">No hay productos disponibles por ahora.</p>;
  }

  if (visible.length === 0) {
    return <p className="text-muted">No encontramos productos con esos filtros.</p>;
  }

  return (
    <ul className="grid gap-5 sm:grid-cols-2 2xl:grid-cols-3">
      {visible.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}
