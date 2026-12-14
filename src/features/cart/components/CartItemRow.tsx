import { Trash2 } from "lucide-react";
import { formatCents } from "@/lib/money";
import { QuantityStepper } from "@/features/inventory/components/QuantityStepper";
import type { CartItem } from "../store/cartStore";

interface CartItemRowProps {
  item: CartItem;
  onIncrement: () => void;
  onDecrement: () => void;
  onRemove: () => void;
}

/**
 * Compact line: name and remove on the top row, price and stepper on the
 * bottom row, so the stepper no longer takes a full line of its own.
 */
export function CartItemRow({ item, onIncrement, onDecrement, onRemove }: CartItemRowProps) {
  return (
    <li className="flex gap-3 rounded-2xl bg-surface p-3">
      <img src={item.imageUrl} alt="" className="size-16 shrink-0 rounded-xl bg-card object-contain p-1" />
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <p className="truncate font-semibold text-ink">{item.name}</p>
          <button
            type="button"
            aria-label={`Quitar ${item.name}`}
            onClick={onRemove}
            className="-mr-1 -mt-1 flex size-10 shrink-0 items-center justify-center rounded-lg text-danger hover:bg-danger-soft"
          >
            <Trash2 aria-hidden="true" size={16} />
          </button>
        </div>
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-bold text-success">{formatCents(item.priceCents * item.quantity)}</p>
          <QuantityStepper
            value={item.quantity}
            itemName={item.name}
            size="sm"
            canDecrement={item.quantity > 1}
            canIncrement
            onDecrement={onDecrement}
            onIncrement={onIncrement}
          />
        </div>
      </div>
    </li>
  );
}
