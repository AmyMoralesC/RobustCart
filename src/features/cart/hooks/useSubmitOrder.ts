import { useMutation } from "@tanstack/react-query";
import { useCartStore } from "../store/cartStore";
import { useNoticeStore } from "@/features/notifications/store/noticeStore";
import { submitOrder } from "../api/ordersApi";
import type { OrderRequest } from "../utils/buildOrder";
import { failureNotice, successNotice } from "../utils/orderNotices";

/**
 * Sends the order through TanStack Query. The cart is cleared only after the
 * server confirms it, and every outcome is announced through a notice, so
 * the cart UI never has to render an error inline.
 */
export function useSubmitOrder() {
  const completeOrder = useCartStore((state) => state.completeOrder);
  const notify = useNoticeStore((state) => state.notify);

  return useMutation({
    mutationFn: ({ payload }: OrderRequest) => submitOrder(payload),
    onSuccess: (_confirmation, { order }) => {
      completeOrder();
      notify({ tone: "success", ...successNotice(order) });
    },
    onError: (error) => {
      notify({ tone: "error", ...failureNotice(error) });
    },
  });
}
