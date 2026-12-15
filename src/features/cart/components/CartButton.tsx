"use client";

import { ShoppingBag } from "lucide-react";
import { useSidePanel } from "@/features/layout/store/sidePanelStore";
import { useCartStore } from "../store/cartStore";

/** Opens or hides the cart tab. The count badge shows items without opening the panel. */
export function CartButton() {
  const count = useCartStore((state) => state.items.reduce((sum, item) => sum + item.quantity, 0));
  const togglePanel = useSidePanel((state) => state.togglePanel);

  return (
    <button
      type="button"
      onClick={() => togglePanel("cart")}
      aria-label={`Carrito, ${count} productos`}
      className="relative flex size-12 shrink-0 items-center justify-center rounded-xl border border-line bg-card text-ink shadow-sm transition-colors hover:border-brand"
    >
      <ShoppingBag aria-hidden="true" size={20} />
      {count > 0 ? (
        <span
          aria-hidden="true"
          className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1.5 text-xs font-bold text-white ring-2 ring-surface"
        >
          {count}
        </span>
      ) : null}
    </button>
  );
}
