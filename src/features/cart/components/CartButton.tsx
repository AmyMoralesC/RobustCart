"use client";

import { ShoppingBag } from "lucide-react";
import { useCartStore } from "../store/cartStore";

/** Opens the cart sheet on small screens and shows how many units are in it. */
export function CartButton() {
  const count = useCartStore((state) => state.items.reduce((sum, item) => sum + item.quantity, 0));
  const setOpen = useCartStore((state) => state.setOpen);

  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      aria-label={`Abrir carrito, ${count} productos`}
      className="relative flex h-12 items-center gap-2 rounded-xl bg-card px-4 text-sm font-semibold text-ink shadow-sm lg:hidden"
    >
      <ShoppingBag aria-hidden="true" size={18} />
      Carrito
      {count > 0 ? (
        <span className="flex min-w-6 items-center justify-center rounded-full bg-brand px-1.5 text-xs text-white">
          {count}
        </span>
      ) : null}
    </button>
  );
}
