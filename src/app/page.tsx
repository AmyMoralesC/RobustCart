import { CatalogBrowser } from "@/features/catalog/components/CatalogBrowser";
import { FilterSidebar } from "@/features/catalog/components/FilterSidebar";
import { CartContent } from "@/features/cart/components/CartContent";
import { NoticeToast } from "@/features/notifications/components/NoticeToast";
import { AppHeader } from "@/features/layout/components/AppHeader";
import { SidePanel } from "@/features/layout/components/SidePanel";
import { SimulatorContent } from "@/features/simulator/components/SimulatorContent";
import { ShellLayout } from "@/features/layout/components/ShellLayout";

/**
 * Desktop: header, then filters | catalog | cart. Below 1024px the filters
 * stack above the catalog and the cart becomes a sheet.
 */
export default function HomePage() {
  return (
    <ShellLayout header={<AppHeader />} filters={<FilterSidebar />} cart={
        <>
          <SidePanel cart={<CartContent />} simulator={<SimulatorContent />} />
          <NoticeToast />
        </>
      }>
      <main className="no-scrollbar flex min-h-0 min-w-0 flex-col gap-6 px-4 py-6 lg:overflow-y-auto lg:px-8 lg:py-8">
        <CatalogBrowser />
      </main>
    </ShellLayout>
  );
}
