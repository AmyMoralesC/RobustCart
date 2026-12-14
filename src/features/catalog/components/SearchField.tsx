"use client";

import { Search } from "lucide-react";
import { useCatalogFilters } from "../store/catalogFilters";

/** Search box bound to the shared catalog filters. */
export function SearchField() {
  const query = useCatalogFilters((state) => state.query);
  const setQuery = useCatalogFilters((state) => state.setQuery);

  return (
    <div className="relative flex h-12 min-w-0 flex-1 items-center">
      <Search aria-hidden="true" size={18} className="pointer-events-none absolute left-4 text-muted" />
      <input
        type="search"
        aria-label="Buscar comida"
        placeholder="Buscar comida"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        className="h-full w-full rounded-xl border border-line bg-card pl-11 pr-4 text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-brand"
      />
    </div>
  );
}
