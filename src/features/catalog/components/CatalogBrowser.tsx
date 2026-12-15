"use client";

import { CartButton } from "@/features/cart/components/CartButton";
import { SimulatorButton } from "@/features/simulator/components/SimulatorButton";
import { ProductGrid } from "./ProductGrid";
import { SearchField } from "./SearchField";

/** Simulator caption, search row with the cart button, then the product grid. */
export function CatalogBrowser() {
  return (
    <section aria-label="Menú" className="flex flex-col gap-5">
      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium text-brand-strong">Simulador de errores HTTP en un carrito de compras</p>
        <div className="flex items-center gap-3">
          <SearchField />
          <SimulatorButton />
          <CartButton />
        </div>
      </div>
      <h2 className="font-display text-2xl text-ink">Encuentra la mejor comida</h2>
      <ProductGrid />
    </section>
  );
}
