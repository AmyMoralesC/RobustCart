"use client";

import { useVisibleProducts } from "../hooks/useVisibleProducts";
import { useCatalogFilters } from "../store/catalogFilters";
import { hasActiveFilters } from "../utils/filterProducts";
import { ActiveFilters } from "./ActiveFilters";
import { CategoryFilter, type CategoryOption } from "./CategoryFilter";
import { FavoritesToggle } from "./FavoritesToggle";
import { FilterSection } from "./FilterSection";
import { PriceFilter } from "./PriceFilter";
import { RatingFilter } from "./RatingFilter";

/** Left column on desktop, stacked above the grid on small screens. */
export function FilterSidebar() {
  const { catalog, visible } = useVisibleProducts();
  const filters = useCatalogFilters();
  const products = catalog.data ?? [];

  const categoryOptions = countByCategory(products);
  const catalogMaxCents = products.reduce((max, p) => Math.max(max, p.priceCents), 0);

  return (
    <aside
      aria-label="Filtros del menú"
      className="no-scrollbar flex flex-col gap-5 border-b border-line bg-card p-5 lg:h-full lg:overflow-y-auto lg:border-b-0 lg:border-r lg:p-6"
    >
      <div className="flex items-center justify-between">
        <h2 className="font-display text-2xl text-ink">Filtros</h2>
        {hasActiveFilters(filters) ? (
          <button type="button" onClick={filters.clearFilters} className="text-sm font-semibold text-brand">
            Limpiar todo
          </button>
        ) : null}
      </div>

      <ActiveFilters />

      <FilterSection title="Precio">
        <PriceFilter catalogMaxCents={catalogMaxCents} />
      </FilterSection>
      <FilterSection title="Categorías">
        <CategoryFilter options={categoryOptions} />
      </FilterSection>
      <FilterSection title="Calificación">
        <RatingFilter />
      </FilterSection>
      <FilterSection title="Favoritos">
        <FavoritesToggle />
      </FilterSection>

      {catalog.isSuccess ? (
        <p className="mt-auto rounded-xl bg-surface p-3 text-center text-sm text-muted">
          Mostrando <strong className="text-ink">{visible.length}</strong> de {products.length} platillos
        </p>
      ) : null}
    </aside>
  );
}

function countByCategory(products: { category: string }[]): CategoryOption[] {
  const counts = new Map<string, number>();
  for (const { category } of products) {
    counts.set(category, (counts.get(category) ?? 0) + 1);
  }
  return [...counts].map(([name, count]) => ({ name, count }));
}
