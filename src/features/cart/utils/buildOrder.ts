import type { OrderPayload } from "../api/ordersApi";
import type { CartItem, Order, OrderType, PaymentMethod } from "../store/cartStore";
import { computeTotals } from "./totals";

export interface OrderRequest {
  /** Body sent to the server. */
  payload: OrderPayload;
  /** Local summary shown once the server confirms the order. */
  order: Order;
}

interface OrderSource {
  items: CartItem[];
  paymentMethod: PaymentMethod;
  orderType: OrderType;
}

/** Turns the cart into a request. Returns null for an empty cart so nothing is sent. */
export function buildOrderRequest(source: OrderSource): OrderRequest | null {
  if (source.items.length === 0) return null;

  const { totalCents } = computeTotals(source.items);
  const itemCount = source.items.reduce((sum, item) => sum + item.quantity, 0);

  return {
    payload: {
      items: source.items.map((item) => ({ productId: Number(item.productId), quantity: item.quantity })),
      orderType: source.orderType,
      paymentMethod: source.paymentMethod,
    },
    order: { totalCents, itemCount, paymentMethod: source.paymentMethod, orderType: source.orderType },
  };
}
