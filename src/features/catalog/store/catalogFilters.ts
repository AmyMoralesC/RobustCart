import { create } from "zustand";

export type MinRating = 0 | 3 | 4;

interface FilterValues {
  categories: string[];
  /** Null means no limit. Stored in minor units like every other price. */
  minPriceCents: number | null;
  maxPriceCents: number | null;
  /** 0 means any rating. */
  minRating: MinRating;
  onlyFavorites: boolean;
}

interface CatalogFiltersState extends FilterValues {
  query: string;
  setQuery: (query: string) => void;
  toggleCategory: (category: string) => void;
  setMinPriceCents: (value: number | null) => void;
  setMaxPriceCents: (value: number | null) => void;
  setMinRating: (value: MinRating) => void;
  setOnlyFavorites: (value: boolean) => void;
  /** Clears every filter but keeps the search text. */
  clearFilters: () => void;
  reset: () => void;
}

const filterDefaults: FilterValues = {
  categories: [],
  minPriceCents: null,
  maxPriceCents: null,
  minRating: 0,
  onlyFavorites: false,
};

/**
 * Filter state shared by the sidebar, the search box and the grid. It lives in
 * a store because those pieces sit in different parts of the layout.
 */
export const useCatalogFilters = create<CatalogFiltersState>()((set) => ({
  ...filterDefaults,
  query: "",
  setQuery: (query) => set({ query }),
  toggleCategory: (category) =>
    set((state) => ({
      categories: state.categories.includes(category)
        ? state.categories.filter((c) => c !== category)
        : [...state.categories, category],
    })),
  setMinPriceCents: (minPriceCents) => set({ minPriceCents }),
  setMaxPriceCents: (maxPriceCents) => set({ maxPriceCents }),
  setMinRating: (minRating) => set({ minRating }),
  setOnlyFavorites: (onlyFavorites) => set({ onlyFavorites }),
  clearFilters: () => set(filterDefaults),
  reset: () => set({ ...filterDefaults, query: "" }),
}));
