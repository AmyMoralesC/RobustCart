import type { Product } from "../model/types";
import type { ApiProduct } from "./types";

/**
 * The only place that knows the external API shape.
 * If FakeStoreAPI renames a field, this is the single file that changes.
 */
export function toProduct(api: ApiProduct): Product {
  return {
    id: String(api.id),
    name: api.title,
    priceCents: Math.round(api.price * 100),
    description: api.description,
    category: api.category,
    imageUrl: api.image,
    rating: api.rating.rate,
  };
}
