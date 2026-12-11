/** Formats integer cents as a currency string. Math stays integer; only display formats. */
export function formatCents(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}
