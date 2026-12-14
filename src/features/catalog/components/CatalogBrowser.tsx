import { CartButton } from "@/features/cart/components/CartButton";
import { ProductGrid } from "./ProductGrid";
import { SearchField } from "./SearchField";

/** Search row (with the cart button beside it) and the product grid. */
export function CatalogBrowser() {
  return (
    <section aria-label="Menú" className="flex flex-col gap-5">
      <div className="flex items-center gap-2">
        <SearchField />
        <CartButton />
      </div>
      <h2 className="text-lg font-semibold text-ink">Encuentra la mejor comida</h2>
      <ProductGrid />
    </section>
  );
}
