"use client";

import { useRef, useState } from "react";
import { useStock } from "../hooks/useStock";
import { QuantityStepper } from "./QuantityStepper";

interface QuantitySelectorProps {
  productId: number;
  /** Called with the chosen quantity. The selector stays unaware of the cart. */
  onAdd?: (quantity: number) => void;
}

/**
 * Quantity picker gated by live stock. Every increment re-checks the backend
 * first; the stepper and add button are blocked while a check is in flight.
 */
export function QuantitySelector({ productId, onAdd }: QuantitySelectorProps) {
  const [quantity, setQuantity] = useState(1);
  // A synchronous lock. React state updates are async, so a fast double
  // click could pass a disabled-state check before the re-render lands.
  const lockRef = useRef(false);
  const stock = useStock(productId);

  const isChecking = stock.isPending || stock.isFetching;
  const available = stock.data ?? 0;
  const soldOut = stock.isSuccess && available === 0;
  const canAdd = !isChecking && !soldOut && !stock.isError;

  async function increment() {
    if (lockRef.current) return;
    lockRef.current = true;
    try {
      const result = await stock.refetch();
      if (result.data !== undefined && result.data > quantity) {
        setQuantity((q) => q + 1);
      }
    } finally {
      lockRef.current = false;
    }
  }

  function handleAdd() {
    onAdd?.(quantity);
    setQuantity(1);
  }

  return (
    <div className="flex flex-col gap-2">
      {stock.isError ? (
        <div role="alert" className="flex items-center justify-between gap-2 rounded-lg bg-danger-soft px-3 py-2 text-sm text-danger">
          <span>No pudimos verificar el inventario.</span>
          <button type="button" onClick={() => stock.refetch()} className="min-h-11 shrink-0 font-semibold underline">
            Reintentar
          </button>
        </div>
      ) : null}

      {soldOut ? <p className="text-sm font-semibold text-danger">Agotado</p> : null}

      <div className="flex items-center gap-2">
        {stock.isPending ? (
          <div role="status" aria-label="Cargando inventario" className="h-11 w-34 animate-pulse rounded-xl bg-line" />
        ) : (
          <QuantityStepper
            value={quantity}
            canDecrement={!isChecking && quantity > 1}
            canIncrement={!isChecking && !soldOut && !stock.isError && quantity < available}
            onDecrement={() => setQuantity((q) => Math.max(1, q - 1))}
            onIncrement={increment}
          />
        )}
        <button
          type="button"
          aria-label="Agregar al carrito"
          disabled={!canAdd}
          onClick={handleAdd}
          className="h-11 min-w-0 flex-1 rounded-xl bg-brand px-3 text-sm font-semibold text-white transition-colors hover:bg-brand-strong disabled:bg-line disabled:text-muted"
        >
          Agregar
        </button>
      </div>
    </div>
  );
}
