import { formatCents } from "@/lib/money";
import type { CartTotals } from "../utils/totals";

interface CartSummaryProps {
  totals: CartTotals;
}

/** Totals block. The discount line is deliberately absent until its rule is decided. */
export function CartSummary({ totals }: CartSummaryProps) {
  return (
    <dl className="flex flex-col gap-2 rounded-2xl bg-surface p-4 text-sm">
      <SummaryRow label="Artículos" value={formatCents(totals.subtotalCents)} />
      <SummaryRow label="IVA" value={formatCents(totals.taxCents)} />
      <div className="my-1 border-t border-line" />
      <SummaryRow label="Total" value={formatCents(totals.totalCents)} emphasized />
    </dl>
  );
}

function SummaryRow({ label, value, emphasized = false }: { label: string; value: string; emphasized?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <dt className={emphasized ? "font-semibold text-ink" : "text-muted"}>{label}</dt>
      <dd className={emphasized ? "text-xl font-bold text-ink" : "font-medium text-ink"}>{value}</dd>
    </div>
  );
}
