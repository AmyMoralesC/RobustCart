export interface TotalsItem {
  productId: string;
  name: string;
  priceCents: number;
  quantity: number;
}

/** Costa Rica's IVA. Matches the "IVA" line in the wireframe. */
export const TAX_RATE = 0.13;

export interface CartTotals {
  subtotalCents: number;
  taxCents: number;
  totalCents: number;
}

/**
 * All money stays in integer cents. Tax is rounded once, on the subtotal,
 * so rounding errors never accumulate per line item.
 */
export function computeTotals(items: TotalsItem[]): CartTotals {
  const subtotalCents = items.reduce((sum, item) => sum + item.priceCents * item.quantity, 0);
  const taxCents = Math.round(subtotalCents * TAX_RATE);

  return { subtotalCents, taxCents, totalCents: subtotalCents + taxCents };
}
