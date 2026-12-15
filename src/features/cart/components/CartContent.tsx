"use client";

import { ShoppingBag } from "lucide-react";
import { useCartStore } from "../store/cartStore";
import { computeTotals } from "../utils/totals";
import { ORDER_TYPE_OPTIONS, PAYMENT_OPTIONS } from "../constants";
import { SegmentedControl } from "./SegmentedControl";
import { CartItemRow } from "./CartItemRow";
import { CartSummary } from "./CartSummary";
import { SubmitOrderButton } from "./SubmitOrderButton";

/**
 * Body of the cart tab. The list scrolls in the middle while the summary,
 * payment and pay action stay pinned at the bottom.
 */
export function CartContent() {
  const items = useCartStore((state) => state.items);
  const paymentMethod = useCartStore((state) => state.paymentMethod);
  const orderType = useCartStore((state) => state.orderType);
  const { setQuantity, removeItem, setPaymentMethod, setOrderType } = useCartStore();

  const totals = computeTotals(items);

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="no-scrollbar flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-5 pb-5 pt-1.5">
        <SegmentedControl
          legend="Tipo de pedido"
          legendHidden
          name="order-type"
          options={ORDER_TYPE_OPTIONS}
          value={orderType}
          onChange={setOrderType}
        />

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
        <SubmitOrderButton disabled={items.length === 0} />
      </footer>
    </div>
  );
}
