const colones = new Intl.NumberFormat("es-CR", {
  style: "currency",
  currency: "CRC",
  maximumFractionDigits: 0,
});

/**
 * Formats minor units (céntimos) as colones, e.g. 650000 -> "₡6.500".
 * Math stays in integers; only this function converts for display.
 */
export function formatCents(cents: number): string {
  return colones.format(cents / 100);
}
