import type { Product } from "../model/types";
import type { ApiProduct } from "./types";
import { toProduct } from "./adapter";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "https://fakestoreapi.com";

/** Error carrying the HTTP status so the UI can tell 404 from 500 from network failure. */
export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export async function fetchProducts(signal?: AbortSignal): Promise<Product[]> {
  const response = await fetch(`${BASE_URL}/products`, { signal });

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
