import { useQuery } from "@tanstack/react-query";
import { fetchStock } from "../api/inventoryApi";

/**
 * Server state for one product's stock. TanStack Query owns loading, error
 * and caching; the component never calls fetch or useEffect directly.
 */
export function useStock(productId: number) {
  return useQuery({
    queryKey: ["stock", productId],
    queryFn: ({ signal }) => fetchStock(productId, signal),
    // Stock changes fast, so never serve a cached value as if it were current.
    staleTime: 0,
    refetchOnWindowFocus: false,
  });
}
