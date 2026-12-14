"use client";

import { useCatalogFilters, type MinRating } from "../store/catalogFilters";

const OPTIONS: readonly { value: MinRating; label: string }[] = [
  { value: 0, label: "Cualquiera" },
  { value: 3, label: "3★ y más" },
  { value: 4, label: "4★ y más" },
];

export function RatingFilter() {
  const minRating = useCatalogFilters((state) => state.minRating);
  const setMinRating = useCatalogFilters((state) => state.setMinRating);

  return (
    <fieldset className="flex flex-col gap-1">
      <legend className="sr-only">Calificación mínima</legend>
      {OPTIONS.map((option) => (
        <label
          key={option.value}
          className="flex min-h-10 cursor-pointer items-center gap-3 rounded-lg px-1 text-sm text-ink transition-colors hover:bg-surface"
        >
          <input
            type="radio"
            name="min-rating"
            value={option.value}
            checked={minRating === option.value}
            onChange={() => setMinRating(option.value)}
            className="size-4 accent-brand"
          />
          {option.label}
        </label>
      ))}
    </fieldset>
  );
}
