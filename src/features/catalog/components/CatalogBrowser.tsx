"use client";

import { useState } from "react";
import { useProducts } from "../hooks/useProducts";
import { ProductGrid } from "./ProductGrid";

/** Holds filter state and derives the category chips from the loaded catalog. */
export function CatalogBrowser() {
  const [category, setCategory] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const products = useProducts();

  // Only categories that have products: empty chips would look broken.
  const categories = products.data ? [...new Set(products.data.map((p) => p.category))] : [];

  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input
          type="search"
          aria-label="Buscar"
          placeholder="Buscar comida"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="h-10 w-full rounded-lg border border-neutral-300 bg-white px-3 sm:max-w-xs"
        />
      </div>

      <div role="group" aria-label="Categorías" className="flex gap-2 overflow-x-auto pb-1">
        <CategoryChip label="Todos" active={category === null} onSelect={() => setCategory(null)} />
        {categories.map((value) => (
          <CategoryChip
            key={value}
            label={capitalize(value)}
            active={category === value}
            onSelect={() => setCategory(value)}
          />
        ))}
      </div>

      <ProductGrid category={category} query={query} />
    </section>
  );
}

function CategoryChip({ label, active, onSelect }: { label: string; active: boolean; onSelect: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onSelect}
      className={`shrink-0 rounded-full px-4 py-1.5 text-sm ${
        active ? "bg-emerald-700 text-white" : "bg-white text-neutral-700 hover:bg-orange-50"
      }`}
    >
      {label}
    </button>
  );
}

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
