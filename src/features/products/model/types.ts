/**
 * Internal product model. Stable: components depend on this, never on the API shape.
 */
export interface Product {
  id: string;
  name: string;
  /** Integer cents. Avoids floating-point drift when summing a cart. */
  priceCents: number;
  description: string;
  category: string;
  imageUrl: string;
  rating: number;
}
