import { useProducts } from "./useProducts";
import { useCatalogFilters } from "../store/catalogFilters";
import { useFavorites } from "../store/favorites";
import { filterProducts } from "../utils/filterProducts";
import { prioritizeFavorites } from "../utils/prioritizeFavorites";

/**
 * The products the user should see: filtered, then favorites first. The grid
 * and the sidebar both read from here so their counts always agree.
 */
export function useVisibleProducts() {
  const catalog = useProducts();
  const filters = useCatalogFilters();
  const favoriteIds = useFavorites((state) => state.ids);

  const visible = catalog.data
    ? prioritizeFavorites(filterProducts(catalog.data, filters, favoriteIds), favoriteIds)
    : [];

  return { catalog, visible };
}
