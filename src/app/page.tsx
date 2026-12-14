import { CatalogBrowser } from "@/features/catalog/components/CatalogBrowser";
import { FilterSidebar } from "@/features/catalog/components/FilterSidebar";
import { CartPanel } from "@/features/cart/components/CartPanel";
import { AppHeader } from "@/features/layout/components/AppHeader";

/**
 * Desktop: header across the top, then filters | catalog | cart.
 * Below 1024px the filters stack above the catalog and the cart becomes a sheet.
 * Same content tree at every size; only the layout classes change.
 */
export default function HomePage() {
  return (
    <div className="flex min-h-dvh flex-col lg:grid lg:h-dvh lg:grid-cols-[260px_minmax(0,1fr)_380px] lg:grid-rows-[auto_minmax(0,1fr)]">
      <AppHeader />
      <FilterSidebar />
      <main className="flex min-w-0 flex-col gap-6 px-4 py-6 lg:overflow-y-auto lg:px-8 lg:py-8">
        <CatalogBrowser />
      </main>
      <CartPanel />
    </div>
  );
}
