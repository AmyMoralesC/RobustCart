"use client";

import { useCatalogFilters } from "../store/catalogFilters";
import { capitalize } from "@/lib/text";

export interface CategoryOption {
  name: string;
  count: number;
}

export function CategoryFilter({ options }: { options: CategoryOption[] }) {
  const selected = useCatalogFilters((state) => state.categories);
  const toggleCategory = useCatalogFilters((state) => state.toggleCategory);

  return (
    <ul className="flex flex-col gap-1">
      {options.map((option) => (
        <li key={option.name}>
          <label className="flex min-h-10 cursor-pointer items-center gap-3 rounded-lg px-1 text-sm text-ink transition-colors hover:bg-surface">
            <input
              type="checkbox"
              checked={selected.includes(option.name)}
              onChange={() => toggleCategory(option.name)}
              className="size-4 accent-brand"
            />
            <span className="flex-1">{capitalize(option.name)}</span>
            <span className="text-muted">({option.count})</span>
          </label>
        </li>
      ))}
    </ul>
  );
}
