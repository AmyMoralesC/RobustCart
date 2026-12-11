import type { Product } from "@/features/products/model/types";
import { formatCents } from "@/lib/money";
import { QuantitySelector } from "@/features/inventory/components/QuantitySelector";
import { useCartStore } from "@/features/cart/store/cartStore";

export function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <article className="flex flex-col gap-3 rounded-xl bg-white p-4 shadow-sm">
      <img src={product.imageUrl} alt={product.name} loading="lazy" className="h-32 w-full object-contain" />
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold text-neutral-900">{product.name}</h3>
        <span className="font-semibold text-emerald-700">{formatCents(product.priceCents)}</span>
      </div>
      <p className="line-clamp-2 text-sm text-neutral-500">{product.description}</p>
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm text-amber-500" aria-label={`Calificación ${product.rating}`}>
          ★ {product.rating.toFixed(1)}
        </span>
        <QuantitySelector productId={Number(product.id)} onAdd={(quantity) => addItem(product, quantity)} />
      </div>
    </article>
  );
}
