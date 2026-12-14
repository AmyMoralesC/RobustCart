"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useVisibleProducts } from "../hooks/useVisibleProducts";
import { useCatalogFilters } from "../store/catalogFilters";
import { hasActiveFilters } from "../utils/filterProducts";
import { ActiveFilters } from "./ActiveFilters";
import { CategoryFilter, type CategoryOption } from "./CategoryFilter";
import { FavoritesToggle } from "./FavoritesToggle";
import { FilterSection } from "./FilterSection";
import { PriceFilter } from "./PriceFilter";
import { RatingFilter } from "./RatingFilter";

const PANEL_ID = "catalog-filter-panel";

/**
 * Left column on desktop. Below 1024px it stacks above the grid and the
 * controls collapse behind a button, so the menu is visible sooner.
 */
export function FilterSidebar() {
  const { catalog, visible } = useVisibleProducts();
  const filters = useCatalogFilters();
  const [isExpanded, setIsExpanded] = useState(false);
  const products = catalog.data ?? [];

  const categoryOptions = countByCategory(products);
  const catalogMaxCents = products.reduce((max, p) => Math.max(max, p.priceCents), 0);
  const panelState = isExpanded ? "flex" : "hidden";

  return (
    <aside
      aria-label="Filtros del menú"
      className="no-scrollbar flex flex-col gap-5 border-b border-line bg-card p-5 lg:h-full lg:min-h-0 lg:overflow-y-auto lg:border-b-0 lg:border-r lg:p-6"
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display text-2xl text-ink">Filtros</h2>
        <div className="flex items-center gap-3">
          {hasActiveFilters(filters) ? (
            <button type="button" onClick={filters.clearFilters} className="text-sm font-semibold text-brand">
              Limpiar todo
            </button>
          ) : null}
          <button
            type="button"
            aria-expanded={isExpanded}
            aria-controls={PANEL_ID}
            onClick={() => setIsExpanded((value) => !value)}
            className="flex h-11 items-center gap-1 rounded-xl px-3 text-sm font-semibold text-ink ring-1 ring-line lg:hidden"
          >
            {isExpanded ? "Ocultar" : "Mostrar"}
            <ChevronDown aria-hidden="true" size={16} className={isExpanded ? "rotate-180 transition-transform" : "transition-transform"} />
          </button>
        </div>
      </div>

      <ActiveFilters />

      <div id={PANEL_ID} className={`${panelState} flex-col gap-5 lg:flex`}>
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
      </div>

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
