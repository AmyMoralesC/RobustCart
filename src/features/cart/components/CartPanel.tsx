"use client";

import { useState } from "react";
import { CheckCircle2, ShoppingBag, X } from "lucide-react";
import { useCartStore, type Order } from "../store/cartStore";
import { computeTotals } from "../utils/totals";
import { ORDER_TYPE_OPTIONS, PAYMENT_OPTIONS } from "../constants";
import { SegmentedControl } from "./SegmentedControl";
import { CartItemRow } from "./CartItemRow";
import { CartSummary } from "./CartSummary";
import { formatCents } from "@/lib/money";

/**
 * Right column on desktop; bottom sheet below 1024px, shown only when opened.
 * Same content tree in both: only the classes change per breakpoint.
 */
export function CartPanel() {
  const items = useCartStore((state) => state.items);
  const paymentMethod = useCartStore((state) => state.paymentMethod);
  const orderType = useCartStore((state) => state.orderType);
  const isOpen = useCartStore((state) => state.isOpen);
  const { setQuantity, removeItem, setPaymentMethod, setOrderType, setOpen, checkout } = useCartStore();
  const [confirmed, setConfirmed] = useState<Order | null>(null);

  const totals = computeTotals(items);

  function handleCheckout() {
    const order = checkout();
    if (order) setConfirmed(order);
  }

  return (
    <>
      {isOpen ? (
        <div aria-hidden="true" onClick={() => setOpen(false)} className="fixed inset-0 z-40 bg-ink/40 lg:hidden" />
      ) : null}

      <aside
        aria-label="Mi pedido"
        className={`${isOpen ? "fixed inset-x-0 bottom-0 z-50 max-h-[85dvh] overflow-y-auto rounded-t-3xl" : "hidden"} flex-col gap-5 bg-card p-5 shadow-2xl lg:sticky lg:top-0 lg:flex lg:h-dvh lg:max-h-none lg:overflow-hidden lg:rounded-none lg:border-l lg:border-line lg:shadow-none`}
      >
        <header className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-ink">Mi pedido</h2>
          <button
            type="button"
            aria-label="Cerrar carrito"
            onClick={() => setOpen(false)}
            className="flex size-11 items-center justify-center rounded-xl text-ink hover:bg-surface lg:hidden"
          >
            <X aria-hidden="true" size={20} />
          </button>
        </header>

        <SegmentedControl
          legend="Tipo de pedido"
          legendHidden
          name="order-type"
          options={ORDER_TYPE_OPTIONS}
          value={orderType}
          onChange={setOrderType}
        />

        {confirmed ? (
          <p role="status" className="flex items-center gap-2 rounded-xl bg-success/10 p-3 text-sm font-medium text-success">
            <CheckCircle2 aria-hidden="true" size={18} />
            Pedido confirmado por {formatCents(confirmed.totalCents)}.
          </p>
        ) : null}

        <div className="flex min-h-0 flex-1 flex-col">
          {items.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-2 text-center text-muted">
              <ShoppingBag aria-hidden="true" size={36} />
              <p>Tu carrito está vacío.</p>
            </div>
          ) : (
            <ul aria-label="Productos en el carrito" className="flex flex-col gap-4 overflow-y-auto pr-1">
              {items.map((item) => (
                <CartItemRow
                  key={item.productId}
                  item={item}
                  onIncrement={() => setQuantity(item.productId, item.quantity + 1)}
                  onDecrement={() => setQuantity(item.productId, item.quantity - 1)}
                  onRemove={() => removeItem(item.productId)}
                />
              ))}
            </ul>
          )}
        </div>

        <CartSummary totals={totals} />

        <SegmentedControl
          legend="Pago"
          name="payment"
          options={PAYMENT_OPTIONS}
          value={paymentMethod}
          onChange={setPaymentMethod}
        />

        <button
          type="button"
          disabled={items.length === 0}
          onClick={handleCheckout}
          className="h-12 w-full rounded-xl bg-brand font-semibold text-white transition-colors hover:bg-brand-strong disabled:bg-line disabled:text-muted"
        >
          Pagar
        </button>
      </aside>
    </>
  );
}
