import { ShoppingBag } from "lucide-react";

/** Top bar: product name on the left, what the demo simulates in the middle. */
export function AppHeader() {
  return (
    <header className="flex items-center gap-4 border-b border-line bg-card px-4 py-3 lg:col-span-full lg:px-8">
      <div className="flex shrink-0 items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-xl bg-brand text-white">
          <ShoppingBag aria-hidden="true" size={20} />
        </span>
        <p className="font-semibold text-ink">
          RobustCart <span className="font-normal text-muted">- Demo</span>
        </p>
      </div>
      <p className="hidden flex-1 text-center text-sm text-muted md:block">
        Simulador de errores HTTP en un carrito de compras
      </p>
    </header>
  );
}
