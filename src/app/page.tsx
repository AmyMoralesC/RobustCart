import { CatalogBrowser } from "@/features/catalog/components/CatalogBrowser";

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 p-4 md:p-8">
      <header>
        <h1 className="text-2xl font-semibold text-neutral-900">RobustCart</h1>
        <p className="text-sm text-neutral-500">Encuentra la comida que buscas</p>
      </header>
      <CatalogBrowser />
    </main>
  );
}
