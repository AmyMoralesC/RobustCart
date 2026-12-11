import type { Product } from "../model/types";
import type { ApiProduct } from "./types";
import { toProduct } from "./adapter";
import { ApiError } from "@/lib/api-error";
import { API_BASE_URL } from "@/lib/config";

export { ApiError };

/**
 * No AbortSignal is passed to fetch on purpose. A signal created by TanStack Query
 * inside jsdom is not an instance of the signal class Node's fetch expects on some
 * Node versions, which makes every query fail in tests. Stale responses are already
 * ignored by TanStack Query, so cancellation is not needed for correctness.
 */
export async function fetchProducts(): Promise<Product[]> {
  const response = await fetch(`${API_BASE_URL}/products`);

  if (!response.ok) {
    throw new ApiError(`Products request failed with ${response.status}`, response.status);
  }

  const text = await response.text();
  if (text.trim() === "") {
    throw new ApiError("Products response was empty", response.status);
  }

  const data = JSON.parse(text) as ApiProduct[];
  return data.map(toProduct);
}
