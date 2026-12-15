"use client";

import { useEffect } from "react";
import { CheckCircle2, X } from "lucide-react";
import { formatCents } from "@/lib/money";
import { PAYMENT_OPTIONS } from "../constants";
import { useCartStore } from "../store/cartStore";

export const ORDER_TOAST_MS = 4000;

/**
 * Confirms a purchase above every view. On phones the cart sheet may be
 * closed or empty after paying, so the notice must not depend on it.
 */
export function OrderToast() {
  const order = useCartStore((state) => state.lastOrder);
  const dismiss = useCartStore((state) => state.dismissLastOrder);

  useEffect(() => {
    if (!order) return;
    const timer = setTimeout(dismiss, ORDER_TOAST_MS);
    return () => clearTimeout(timer);
  }, [order, dismiss]);

  if (!order) return null;

  const paymentLabel = PAYMENT_OPTIONS.find((option) => option.value === order.paymentMethod)?.label ?? "";

  return (
    <div
      role="status"
      aria-live="polite"
      className="animate-toast fixed inset-x-4 top-4 z-[60] mx-auto flex max-w-sm items-center gap-3 rounded-2xl bg-card p-4 shadow-2xl ring-1 ring-line lg:inset-x-auto lg:right-6 lg:top-6 lg:mx-0 lg:w-96 lg:max-w-none"
    >
      <CheckCircle2 aria-hidden="true" size={28} className="shrink-0 text-success" />
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-ink">Pedido confirmado</p>
        <p className="text-sm text-muted">
          {order.itemCount} {order.itemCount === 1 ? "producto" : "productos"} · {formatCents(order.totalCents)} · {paymentLabel}
        </p>
      </div>
      <button
        type="button"
        aria-label="Cerrar aviso"
        onClick={dismiss}
        className="flex size-11 shrink-0 items-center justify-center rounded-xl text-ink hover:bg-surface"
      >
        <X aria-hidden="true" size={18} />
      </button>
    </div>
  );
}
