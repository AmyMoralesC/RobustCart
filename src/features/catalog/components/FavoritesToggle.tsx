"use client";

import { useCatalogFilters } from "../store/catalogFilters";

/** Switch that limits the grid to favorited products. */
export function FavoritesToggle() {
  const onlyFavorites = useCatalogFilters((state) => state.onlyFavorites);
  const setOnlyFavorites = useCatalogFilters((state) => state.setOnlyFavorites);

  return (
    <label className="flex min-h-11 cursor-pointer items-center justify-between gap-3 text-sm text-ink">
      Solo favoritos
      <input
        type="checkbox"
        role="switch"
        checked={onlyFavorites}
        onChange={(event) => setOnlyFavorites(event.target.checked)}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        className="relative h-6 w-11 shrink-0 rounded-full bg-line transition-colors after:absolute after:left-0.5 after:top-0.5 after:size-5 after:rounded-full after:bg-white after:shadow-sm after:transition-transform after:content-[''] peer-checked:bg-brand peer-checked:after:translate-x-5 peer-focus-visible:ring-2 peer-focus-visible:ring-brand"
      />
    </label>
  );
}
