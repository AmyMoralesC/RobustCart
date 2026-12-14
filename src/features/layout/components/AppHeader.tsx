import { ShoppingBag } from "lucide-react";

/** Top bar with the product name. The simulator caption lives above the search box. */
export function AppHeader() {
  return (
    <header className="flex items-center gap-3 border-b border-line bg-card px-5 py-3 shadow-sm lg:col-span-full lg:px-8">
      <span className="flex size-10 items-center justify-center rounded-xl bg-brand text-white shadow-sm">
        <ShoppingBag aria-hidden="true" size={20} />
      </span>
      <p className="font-display text-xl font-semibold text-ink">
        RobustCart <span className="font-sans text-base font-normal text-muted">- Demo</span>
      </p>
    </header>
  );
}
