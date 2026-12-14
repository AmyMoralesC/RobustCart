export interface TotalsItem {
  productId: string;
  name: string;
  priceCents: number;
  quantity: number;
}

/** Costa Rica's IVA. */
export const TAX_RATE = 0.13;

export interface CartTotals {
  subtotalCents: number;
  taxCents: number;
  totalCents: number;
}

/**
 * Money stays in integer minor units. IVA is rounded to whole colones, which
 * is how the amount is shown and charged, so the displayed total always adds up.
 */
export function computeTotals(items: TotalsItem[]): CartTotals {
  const subtotalCents = items.reduce((sum, item) => sum + item.priceCents * item.quantity, 0);
  const taxCents = Math.round((subtotalCents * TAX_RATE) / 100) * 100;

  return { subtotalCents, taxCents, totalCents: subtotalCents + taxCents };
}
