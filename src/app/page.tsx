import { CatalogBrowser } from "@/features/catalog/components/CatalogBrowser";
import { CartButton } from "@/features/cart/components/CartButton";
import { CartPanel } from "@/features/cart/components/CartPanel";

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 p-4 md:p-8">
      <header className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-neutral-900">RobustCart</h1>
          <p className="text-sm text-neutral-500">Encuentra la comida que buscas</p>
        </div>
        <CartButton />
      </header>
      <div className="grid gap-6 md:grid-cols-[1fr_320px]">
        <CatalogBrowser />
        <CartPanel />
      </div>
    </main>
  );
}
