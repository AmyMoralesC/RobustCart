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
 * One cart line. The stepper sits under the name so the row fits a 380px
 * column. Note: quantities changed here are not re-checked against stock yet.
 */
export function CartItemRow({ item, onIncrement, onDecrement, onRemove }: CartItemRowProps) {
  return (
    <li className="flex items-start gap-3">
      <img src={item.imageUrl} alt="" className="size-14 shrink-0 rounded-xl bg-brand-soft object-contain p-1" />
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate font-medium text-ink">{item.name}</p>
            <p className="text-sm font-semibold text-success">{formatCents(item.priceCents * item.quantity)}</p>
          </div>
          <button
            type="button"
            aria-label={`Quitar ${item.name}`}
            onClick={onRemove}
            className="flex size-11 shrink-0 items-center justify-center rounded-xl text-danger hover:bg-danger-soft"
          >
            <Trash2 aria-hidden="true" size={18} />
          </button>
        </div>
        <QuantityStepper
          value={item.quantity}
          itemName={item.name}
          canDecrement={item.quantity > 1}
          canIncrement
          onDecrement={onDecrement}
          onIncrement={onIncrement}
        />
      </div>
    </li>
  );
}
