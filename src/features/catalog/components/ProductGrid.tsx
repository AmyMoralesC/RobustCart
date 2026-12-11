"use client";

import { useProducts } from "../hooks/useProducts";
import { filterProducts } from "../utils/filterProducts";
import { ProductCard } from "./ProductCard";

interface ProductGridProps {
  category: string | null;
  query: string;
}

/** Owns the four data states: loading, error, empty catalog, and filtered results. */
export function ProductGrid({ category, query }: ProductGridProps) {
  const products = useProducts();

  if (products.isPending) {
    return (
      <div role="status" aria-label="Cargando productos" className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="h-64 animate-pulse rounded-xl bg-neutral-200" />
        ))}
      </div>
    );
  }

  if (products.isError) {
    return (
      <div role="alert" className="flex flex-col items-start gap-2 rounded-xl bg-red-50 p-4 text-red-800">
        <p>No pudimos cargar el menú.</p>
        <button type="button" onClick={() => products.refetch()} className="underline">
          Reintentar
        </button>
      </div>
    );
  }

  if (products.data.length === 0) {
    return <p className="text-neutral-500">No hay productos disponibles por ahora.</p>;
  }

  const visible = filterProducts(products.data, { category, query });

  if (visible.length === 0) {
    return <p className="text-neutral-500">No encontramos productos para tu búsqueda.</p>;
  }

  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {visible.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}
