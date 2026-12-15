import { useMutation } from "@tanstack/react-query";
import { useCartStore } from "../store/cartStore";
import { submitOrder } from "../api/ordersApi";
import type { OrderRequest } from "../utils/buildOrder";

/**
 * Sends the order through TanStack Query so pending and error states come
 * for free. The cart is cleared only after the server confirms it, so a
 * failed payment keeps the items for a retry.
 */
export function useSubmitOrder() {
  const completeOrder = useCartStore((state) => state.completeOrder);

  return useMutation({
    mutationFn: ({ payload }: OrderRequest) => submitOrder(payload),
    onSuccess: (_confirmation, { order }) => completeOrder(order),
  });
}
