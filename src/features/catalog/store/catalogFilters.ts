import { create } from "zustand";

interface CatalogFiltersState {
  query: string;
  categories: string[];
  /** Null means no price limit. Stored in minor units like every other price. */
  maxPriceCents: number | null;
  setQuery: (query: string) => void;
  toggleCategory: (category: string) => void;
  setMaxPriceCents: (value: number | null) => void;
  reset: () => void;
}

const initialFilters = {
  query: "",
  categories: [] as string[],
  maxPriceCents: null as number | null,
};

/**
 * Filter state shared by the sidebar, the search box and the grid. It lives in
 * a store because those three sit in different parts of the layout.
 */
export const useCatalogFilters = create<CatalogFiltersState>()((set) => ({
  ...initialFilters,
  setQuery: (query) => set({ query }),
  toggleCategory: (category) =>
    set((state) => ({
      categories: state.categories.includes(category)
        ? state.categories.filter((c) => c !== category)
        : [...state.categories, category],
    })),
  setMaxPriceCents: (maxPriceCents) => set({ maxPriceCents }),
  reset: () => set(initialFilters),
}));
