"use client";

import { X } from "lucide-react";
import { formatCents } from "@/lib/money";
import { capitalize } from "@/lib/text";
import { useCatalogFilters } from "../store/catalogFilters";

interface Chip {
  key: string;
  label: string;
  remove: () => void;
}

/** Removable chips for every active filter. Renders nothing when none is set. */
export function ActiveFilters() {
  const filters = useCatalogFilters();

  const chips: Chip[] = [
    ...filters.categories.map((category) => ({
      key: `category-${category}`,
      label: capitalize(category),
      remove: () => filters.toggleCategory(category),
    })),
    ...(filters.minPriceCents !== null || filters.maxPriceCents !== null
      ? [
          {
            key: "price",
            label: priceLabel(filters.minPriceCents, filters.maxPriceCents),
            remove: () => {
              filters.setMinPriceCents(null);
              filters.setMaxPriceCents(null);
            },
          },
        ]
      : []),
    ...(filters.minRating > 0
      ? [{ key: "rating", label: `${filters.minRating}★ y más`, remove: () => filters.setMinRating(0) }]
      : []),
    ...(filters.onlyFavorites
      ? [{ key: "favorites", label: "Solo favoritos", remove: () => filters.setOnlyFavorites(false) }]
      : []),
  ];

  if (chips.length === 0) return null;

  return (
    <ul aria-label="Filtros activos" className="flex flex-wrap gap-2">
      {chips.map((chip) => (
        <li key={chip.key}>
          <button
            type="button"
            aria-label={`Quitar filtro ${chip.label}`}
            onClick={chip.remove}
            className="inline-flex min-h-9 items-center gap-2 rounded-full bg-brand-soft px-3 text-sm font-medium text-brand-strong"
          >
            {chip.label}
            <X aria-hidden="true" size={14} />
          </button>
        </li>
      ))}
    </ul>
  );
}

function priceLabel(min: number | null, max: number | null): string {
  const parts: string[] = [];
  if (min !== null) parts.push(`desde ${formatCents(min)}`);
  if (max !== null) parts.push(`hasta ${formatCents(max)}`);
  return parts.join(" ");
}
