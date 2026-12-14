"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, ShoppingBag, X } from "lucide-react";
import { useCartStore, type Order } from "../store/cartStore";
import { computeTotals } from "../utils/totals";
import { ORDER_TYPE_OPTIONS, PAYMENT_OPTIONS } from "../constants";
import { SegmentedControl } from "./SegmentedControl";
import { CartItemRow } from "./CartItemRow";
import { CartSummary } from "./CartSummary";
import { formatCents } from "@/lib/money";

const CONFIRMATION_MS = 4000;

/**
 * Header and footer stay fixed; only the middle scrolls. That keeps the
 * payment controls and the pay button on screen however long the order is.
 */
export function CartPanel() {
  const items = useCartStore((state) => state.items);
  const paymentMethod = useCartStore((state) => state.paymentMethod);
  const orderType = useCartStore((state) => state.orderType);
  const isOpen = useCartStore((state) => state.isOpen);
  const isDesktopCartVisible = useCartStore((state) => state.isDesktopCartVisible);
  const { setQuantity, removeItem, setPaymentMethod, setOrderType, setOpen, checkout } = useCartStore();
  const [confirmed, setConfirmed] = useState<Order | null>(null);

  // The confirmation is a transient notice; it clears itself so the next order starts clean.
  useEffect(() => {
    if (!confirmed) return;
    const timer = setTimeout(() => setConfirmed(null), CONFIRMATION_MS);
    return () => clearTimeout(timer);
  }, [confirmed]);

  const totals = computeTotals(items);

  function handleCheckout() {
    const order = checkout();
    if (order) setConfirmed(order);
  }

  // Mobile: a sheet shown when open. Desktop: a column shown unless hidden by the cart button.
  const mobileState = isOpen ? "fixed inset-x-0 bottom-0 z-50 flex max-h-[85dvh] rounded-t-3xl" : "hidden";
  const desktopState = isDesktopCartVisible
    ? "lg:static lg:flex lg:h-full lg:max-h-none lg:rounded-none lg:border-l lg:border-line lg:shadow-none"
    : "lg:hidden";

  return (
    <>
      {isOpen ? (
        <div aria-hidden="true" onClick={() => setOpen(false)} className="fixed inset-0 z-40 bg-ink/40 lg:hidden" />
      ) : null}

      <aside
        aria-label="Mi pedido"
        className={`${mobileState} ${desktopState} min-h-0 flex-col bg-card shadow-2xl`}
      >
        <header className="flex shrink-0 items-center justify-between px-5 pb-3 pt-5">
          <h2 className="font-display text-2xl text-ink">Mi pedido</h2>
          <button
            type="button"
            aria-label="Cerrar carrito"
            onClick={() => setOpen(false)}
            className="flex size-11 items-center justify-center rounded-xl text-ink hover:bg-surface lg:hidden"
          >
            <X aria-hidden="true" size={20} />
          </button>
        </header>

        <div className="no-scrollbar flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-5 pb-5 pt-1.5">
          <SegmentedControl
            legend="Tipo de pedido"
            legendHidden
            name="order-type"
            options={ORDER_TYPE_OPTIONS}
            value={orderType}
            onChange={setOrderType}
          />

          {confirmed ? (
            <p role="status" className="flex items-center gap-2 rounded-2xl bg-success/10 p-3 text-sm font-medium text-success">
              <CheckCircle2 aria-hidden="true" size={18} />
              Pedido confirmado por {formatCents(confirmed.totalCents)}.
            </p>
          ) : null}

          {items.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-2 py-10 text-center text-muted">
              <ShoppingBag aria-hidden="true" size={36} />
              <p>Tu carrito está vacío.</p>
            </div>
          ) : (
            <ul aria-label="Productos en el carrito" className="flex flex-col gap-3">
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

        <footer className="flex shrink-0 flex-col gap-4 border-t border-line px-5 py-4">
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
        </footer>
      </aside>
    </>
  );
}
