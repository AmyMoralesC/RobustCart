"use client";

import { useCartStore } from "../store/cartStore";

/** Opens the cart on small screens and shows how many units are in it. */
export function CartButton() {
  const count = useCartStore((state) => state.items.reduce((sum, item) => sum + item.quantity, 0));
  const setOpen = useCartStore((state) => state.setOpen);

  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      aria-label={`Abrir carrito, ${count} productos`}
      className="relative rounded-lg border bg-white px-3 py-2 text-sm md:hidden"
    >
      Carrito
      {count > 0 ? (
        <span className="ml-2 rounded-full bg-orange-600 px-2 text-white">{count}</span>
      ) : null}
    </button>
  );
}
