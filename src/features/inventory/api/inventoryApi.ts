import { ApiError } from "@/lib/api-error";
import { API_BASE_URL } from "@/lib/config";

interface InventoryResponse {
  productId: number;
  stock: number;
}

/** Returns units in stock for a product. Throws ApiError on any non-2xx or empty body. */
/** No AbortSignal, for the same reason as fetchProducts: see productsApi.ts. */
export async function fetchStock(productId: number): Promise<number> {
  const response = await fetch(`${API_BASE_URL}/inventory/${productId}`);

  if (!response.ok) {
    throw new ApiError(`Inventory request failed with ${response.status}`, response.status);
  }

  const text = await response.text();
  if (text.trim() === "") {
    throw new ApiError("Inventory response was empty", response.status);
  }

  return (JSON.parse(text) as InventoryResponse).stock;
}
