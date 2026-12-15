import { CatalogBrowser } from "@/features/catalog/components/CatalogBrowser";
import { FilterSidebar } from "@/features/catalog/components/FilterSidebar";
import { CartPanel } from "@/features/cart/components/CartPanel";
import { OrderToast } from "@/features/cart/components/OrderToast";
import { AppHeader } from "@/features/layout/components/AppHeader";
import { ShellLayout } from "@/features/layout/components/ShellLayout";

/**
 * Desktop: header, then filters | catalog | cart. Below 1024px the filters
 * stack above the catalog and the cart becomes a sheet.
 */
export default function HomePage() {
  return (
    <ShellLayout header={<AppHeader />} filters={<FilterSidebar />} cart={<><CartPanel /><OrderToast /></>}>
      <main className="no-scrollbar flex min-h-0 min-w-0 flex-col gap-6 px-4 py-6 lg:overflow-y-auto lg:px-8 lg:py-8">
        <CatalogBrowser />
      </main>
    </ShellLayout>
  );
}
