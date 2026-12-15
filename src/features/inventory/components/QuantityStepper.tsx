import { Minus, Plus } from "lucide-react";

type StepperSize = "md" | "sm";

const SIZE_CLASSES: Record<StepperSize, { box: string; button: string; count: string; icon: number }> = {
  md: { box: "h-11", button: "size-11", count: "text-base", icon: 16 },
  sm: { box: "h-10", button: "size-10", count: "text-sm", icon: 14 },
};

interface QuantityStepperProps {
  value: number;
  /** Adds " de <name>" to the aria labels when the stepper sits next to a product. */
  itemName?: string;
  size?: StepperSize;
  canDecrement: boolean;
  canIncrement: boolean;
  onDecrement: () => void;
  onIncrement: () => void;
}

/** Presentational stepper. It knows nothing about stock or the cart. */
export function QuantityStepper({
  value,
  itemName,
  size = "md",
  canDecrement,
  canIncrement,
  onDecrement,
  onIncrement,
}: QuantityStepperProps) {
  const suffix = itemName ? ` de ${itemName}` : "";
  const classes = SIZE_CLASSES[size];

  return (
    <div className={`flex shrink-0 items-center rounded-xl border border-line bg-card ${classes.box}`}>
      <button
        type="button"
        aria-label={`Disminuir cantidad${suffix}`}
        disabled={!canDecrement}
        onClick={onDecrement}
        className={`flex items-center justify-center rounded-xl text-ink disabled:text-muted/40 ${classes.button}`}
      >
        <Minus aria-hidden="true" size={classes.icon} />
      </button>
      <span
        role="status"
        aria-label={`Cantidad${suffix}`}
        className={`min-w-8 text-center font-semibold tabular-nums ${classes.count}`}
      >
        {value}
      </span>
      <button
        type="button"
        aria-label={`Aumentar cantidad${suffix}`}
        disabled={!canIncrement}
        onClick={onIncrement}
        className={`flex items-center justify-center rounded-xl text-ink disabled:text-muted/40 ${classes.button}`}
      >
        <Plus aria-hidden="true" size={classes.icon} />
      </button>
    </div>
  );
}
