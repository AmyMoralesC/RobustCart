import { Minus, Plus } from "lucide-react";

interface QuantityStepperProps {
  value: number;
  /** Adds " de <name>" to the aria labels when the stepper sits next to a product. */
  itemName?: string;
  canDecrement: boolean;
  canIncrement: boolean;
  onDecrement: () => void;
  onIncrement: () => void;
}

/** Presentational stepper. It knows nothing about stock or the cart. */
export function QuantityStepper({
  value,
  itemName,
  canDecrement,
  canIncrement,
  onDecrement,
  onIncrement,
}: QuantityStepperProps) {
  const suffix = itemName ? ` de ${itemName}` : "";

  return (
    <div className="flex h-11 shrink-0 items-center rounded-xl border border-line bg-card">
      <button
        type="button"
        aria-label={`Disminuir cantidad${suffix}`}
        disabled={!canDecrement}
        onClick={onDecrement}
        className="flex size-11 items-center justify-center rounded-xl text-ink disabled:text-muted/40"
      >
        <Minus aria-hidden="true" size={16} />
      </button>
      <span role="status" aria-label={`Cantidad${suffix}`} className="min-w-8 text-center font-semibold tabular-nums">
        {value}
      </span>
      <button
        type="button"
        aria-label={`Aumentar cantidad${suffix}`}
        disabled={!canIncrement}
        onClick={onIncrement}
        className="flex size-11 items-center justify-center rounded-xl text-ink disabled:text-muted/40"
      >
        <Plus aria-hidden="true" size={16} />
      </button>
    </div>
  );
}
