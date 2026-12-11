"use client";

import { useState } from "react";
import { useCartStore, type Order, type PaymentMethod } from "../store/cartStore";
import { computeTotals } from "../utils/totals";
import { formatCents } from "@/lib/money";

const PAYMENT_OPTIONS: { value: PaymentMethod; label: string }[] = [
  { value: "efectivo", label: "Efectivo" },
  { value: "debito", label: "Débito" },
  { value: "ewallet", label: "E-Wallet" },
];

/**
 * The cart as a side column on desktop and a bottom sheet on small screens.
 * Only the layout classes change between breakpoints; the content is one tree.
 */
export function CartPanel() {
  const items = useCartStore((state) => state.items);
  const paymentMethod = useCartStore((state) => state.paymentMethod);
  const isOpen = useCartStore((state) => state.isOpen);
  const { setQuantity, removeItem, setPaymentMethod, setOpen, checkout } = useCartStore();
  const [confirmed, setConfirmed] = useState<Order | null>(null);

  const totals = computeTotals(items);

  function handleCheckout() {
    const order = checkout();
    if (order) setConfirmed(order);
  }

  return (
    <aside
      aria-label="Mi pedido"
      className={`${isOpen ? "fixed inset-x-0 bottom-0 max-h-[80vh] overflow-y-auto rounded-t-2xl" : "hidden"} flex flex-col gap-4 bg-white p-4 shadow-lg md:sticky md:top-4 md:block md:max-h-none md:rounded-xl md:shadow-sm`}
    >
      <header className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Mi pedido</h2>
        <button type="button" aria-label="Cerrar carrito" onClick={() => setOpen(false)} className="md:hidden">
          ✕
        </button>
      </header>

      {confirmed ? (
        <p role="status" className="rounded bg-emerald-50 p-3 text-sm text-emerald-800">
          Pedido confirmado por {formatCents(confirmed.totalCents)}.
        </p>
      ) : null}

      {items.length === 0 ? (
        <p className="text-sm text-neutral-500">Tu carrito está vacío.</p>
      ) : (
        <ul aria-label="Productos en el carrito" className="flex flex-col gap-3">
          {items.map((item) => (
            <li key={item.productId} className="flex items-center justify-between gap-2">
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-emerald-700">{formatCents(item.priceCents)}</p>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  aria-label={`Disminuir cantidad de ${item.name}`}
                  onClick={() => setQuantity(item.productId, item.quantity - 1)}
                  className="h-8 w-8 rounded border"
                >
                  −
                </button>
                <span className="w-6 text-center">{item.quantity}</span>
                <button
                  type="button"
                  aria-label={`Aumentar cantidad de ${item.name}`}
                  onClick={() => setQuantity(item.productId, item.quantity + 1)}
                  className="h-8 w-8 rounded border"
                >
                  +
                </button>
                <button
                  type="button"
                  aria-label={`Quitar ${item.name}`}
                  onClick={() => removeItem(item.productId)}
                  className="ml-1 text-red-700"
                >
                  🗑
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <dl className="flex flex-col gap-1 text-sm">
        <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatCents(totals.subtotalCents)}</dd></div>
        <div className="flex justify-between"><dt>IVA</dt><dd>{formatCents(totals.taxCents)}</dd></div>
        <div className="flex justify-between font-semibold"><dt>Total</dt><dd>{formatCents(totals.totalCents)}</dd></div>
      </dl>

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-1 text-sm font-medium">Pago</legend>
        <div className="flex flex-wrap gap-2">
          {PAYMENT_OPTIONS.map((option) => (
            <label
              key={option.value}
              className={`cursor-pointer rounded-full px-3 py-1 text-sm ${
                paymentMethod === option.value ? "bg-neutral-900 text-white" : "bg-neutral-100"
              }`}
            >
              <input
                type="radio"
                name="payment"
                value={option.value}
                checked={paymentMethod === option.value}
                onChange={() => setPaymentMethod(option.value)}
                className="sr-only"
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>

      <button
        type="button"
        disabled={items.length === 0}
        onClick={handleCheckout}
        className="h-11 rounded-lg bg-emerald-700 font-medium text-white disabled:opacity-40"
      >
        Pagar
      </button>
    </aside>
  );
}
