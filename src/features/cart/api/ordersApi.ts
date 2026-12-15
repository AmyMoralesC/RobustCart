import { ApiError } from "@/lib/api-error";
import { API_BASE_URL } from "@/lib/config";
import type { OrderType, PaymentMethod } from "../store/cartStore";

/** Request body for POST /orders. Product ids are numbers on the wire, strings in the app. */
export interface OrderPayload {
  items: { productId: number; quantity: number }[];
  orderType: OrderType;
  paymentMethod: PaymentMethod;
}

interface OrderResponse {
  orderId: string;
}

/**
 * Submits the order. Throws ApiError for non-2xx, empty bodies and bodies
 * that are not valid JSON, so a damaged 200 is never treated as success.
 * No AbortSignal, for the same jsdom reason as productsApi.ts.
 */
export async function submitOrder(payload: OrderPayload): Promise<OrderResponse> {
  const response = await fetch(`${API_BASE_URL}/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new ApiError(`Order request failed with ${response.status}`, response.status);
  }

  const text = await response.text();
  if (text.trim() === "") {
    throw new ApiError("Order response was empty", response.status);
  }

  return parseOrderResponse(text, response.status);
}

function parseOrderResponse(text: string, status: number): OrderResponse {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    throw new ApiError("Order response was not valid JSON", status);
  }

  if (typeof data === "object" && data !== null && typeof (data as { orderId?: unknown }).orderId === "string") {
    return data as OrderResponse;
  }
  throw new ApiError("Order response had an unexpected shape", status);
}
