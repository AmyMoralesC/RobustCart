"use client";

import { Star } from "lucide-react";
import type { Product } from "@/features/products/model/types";
import { formatCents } from "@/lib/money";
import { useCartStore } from "@/features/cart/store/cartStore";
import { QuantitySelector } from "@/features/inventory/components/QuantitySelector";
import { useFavorites } from "../store/favorites";
import { FavoriteButton } from "./FavoriteButton";

export function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((state) => state.addItem);
  const isFavorite = useFavorites((state) => state.ids.includes(product.id));
  const toggleFavorite = useFavorites((state) => state.toggle);

  return (
    <article className="flex h-full flex-col gap-4 rounded-3xl bg-card p-3 shadow-sm ring-1 ring-line/70 transition-shadow hover:shadow-md">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-gradient-to-br from-brand-soft to-white">
        <img src={product.imageUrl} alt="" loading="lazy" className="size-full object-contain p-5" />
        <FavoriteButton
          pressed={isFavorite}
          productName={product.name}
          onToggle={() => toggleFavorite(product.id)}
        />
      </div>

      <div className="flex flex-col gap-1.5 px-1">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-semibold leading-snug text-ink">{product.name}</h3>
          <span className="shrink-0 font-bold text-success">{formatCents(product.priceCents)}</span>
        </div>
        <p className="line-clamp-2 text-sm leading-relaxed text-muted">{product.description}</p>
        <span className="mt-0.5 flex items-center gap-1 text-sm font-semibold text-ink">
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
