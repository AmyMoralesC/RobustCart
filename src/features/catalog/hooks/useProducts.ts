import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "@/features/products/api/productsApi";

/** Shared product list. Same query key everywhere, so the request runs once. */
export function useProducts() {
  return useQuery({
    queryKey: ["products"],
    queryFn: ({ signal }) => fetchProducts(signal),
  });
}
