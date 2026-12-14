"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import type { Product } from "@/features/products/model/types";
import { formatCents } from "@/lib/money";
import { useCartStore } from "@/features/cart/store/cartStore";
import { QuantitySelector } from "@/features/inventory/components/QuantitySelector";
import { FavoriteButton } from "./FavoriteButton";

export function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((state) => state.addItem);
  const [isFavorite, setFavorite] = useState(false);

  return (
    <article className="flex h-full flex-col gap-3 rounded-2xl bg-card p-3 shadow-sm ring-1 ring-line/60">
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-brand-soft">
        <img src={product.imageUrl} alt="" loading="lazy" className="size-full object-contain p-4" />
        <FavoriteButton
          pressed={isFavorite}
          productName={product.name}
          onToggle={() => setFavorite((value) => !value)}
        />
      </div>

      <div className="flex flex-col gap-1 px-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="line-clamp-1 font-semibold text-ink">{product.name}</h3>
          <span className="shrink-0 font-semibold text-success">{formatCents(product.priceCents)}</span>
        </div>
        <p className="line-clamp-2 text-sm text-muted">{product.description}</p>
        <span className="flex items-center gap-1 text-sm font-medium text-ink">
          <Star aria-hidden="true" size={14} className="fill-amber-400 text-amber-400" />
          <span className="sr-only">Calificación:</span>
          {product.rating.toFixed(1)}
        </span>
      </div>

      <div className="mt-auto px-1">
        <QuantitySelector productId={Number(product.id)} onAdd={(quantity) => addItem(product, quantity)} />
      </div>
    </article>
  );
}
