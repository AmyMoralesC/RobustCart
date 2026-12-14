"use client";

import { useProducts } from "../hooks/useProducts";
import { useCatalogFilters } from "../store/catalogFilters";
import { formatCents } from "@/lib/money";
import { capitalize } from "@/lib/text";

/** Price slider step: ₡500, expressed in minor units. */
const PRICE_STEP_CENTS = 50000;

/** Left column on desktop, stacked above the grid on small screens. */
export function FilterSidebar() {
  const products = useProducts();
  const categories = products.data ? [...new Set(products.data.map((p) => p.category))] : [];
  const maxProductCents = products.data?.reduce((max, p) => Math.max(max, p.priceCents), 0) ?? 0;
  const sliderMax = Math.ceil(maxProductCents / PRICE_STEP_CENTS) * PRICE_STEP_CENTS;

  const selected = useCatalogFilters((state) => state.categories);
  const toggleCategory = useCatalogFilters((state) => state.toggleCategory);
  const maxPriceCents = useCatalogFilters((state) => state.maxPriceCents);
  const setMaxPriceCents = useCatalogFilters((state) => state.setMaxPriceCents);
  const reset = useCatalogFilters((state) => state.reset);

  const sliderValue = maxPriceCents ?? sliderMax;

  return (
    <aside
      aria-label="Filtros del menú"
      className="flex flex-col gap-6 border-b border-line bg-card p-4 lg:h-full lg:overflow-y-auto lg:border-b-0 lg:border-r lg:p-6"
    >
      <h2 className="text-lg font-semibold text-ink">Filtro</h2>

      <fieldset className="flex flex-col">
        <legend className="mb-1 text-sm font-semibold text-ink">Categorías</legend>
        {categories.map((category) => (
          <label key={category} className="flex min-h-11 cursor-pointer items-center gap-3 text-sm text-ink">
            <input
              type="checkbox"
              checked={selected.includes(category)}
              onChange={() => toggleCategory(category)}
              className="size-5 accent-brand"
            />
            {capitalize(category)}
          </label>
        ))}
      </fieldset>

      <div className="flex flex-col gap-2">
        <label htmlFor="max-price" className="text-sm font-semibold text-ink">
          Precio máximo: {formatCents(sliderValue)}
        </label>
        <input
          id="max-price"
          type="range"
          min={0}
          max={sliderMax}
          step={PRICE_STEP_CENTS}
          value={sliderValue}
          onChange={(event) => setMaxPriceCents(Number(event.target.value))}
          className="w-full accent-brand"
        />
      </div>

      <button
        type="button"
        onClick={reset}
        className="mt-auto h-11 rounded-xl border border-line text-sm font-semibold text-ink hover:border-brand lg:mt-auto"
      >
        Limpiar
      </button>
    </aside>
  );
}
