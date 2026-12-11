import type { Product } from "../model/types";
import type { ApiProduct } from "./types";
import { toProduct } from "./adapter";
import { ApiError } from "@/lib/api-error";
import { API_BASE_URL } from "@/lib/config";

export { ApiError };

export async function fetchProducts(signal?: AbortSignal): Promise<Product[]> {
  const response = await fetch(`${API_BASE_URL}/products`, { signal });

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
