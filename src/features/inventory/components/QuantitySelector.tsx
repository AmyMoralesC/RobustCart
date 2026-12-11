"use client";

import { useRef, useState } from "react";
import { useStock } from "../hooks/useStock";

interface QuantitySelectorProps {
  productId: number;
  /** Called with the chosen quantity. The selector stays unaware of the cart. */
  onAdd?: (quantity: number) => void;
}

/**
 * Quantity picker gated by live stock. Every increment re-checks the backend
 * first; the button is blocked while a check is in flight.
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

  return (
    <div className="flex flex-col gap-2">
      {stock.isError ? (
        <div role="alert" className="flex items-center gap-2 text-sm text-red-700">
          <span>No pudimos verificar el inventario.</span>
          <button type="button" onClick={() => stock.refetch()} className="underline">
            Reintentar
          </button>
        </div>
      ) : null}
      <div className="flex items-center gap-2">
        {stock.isPending ? (
          <div role="status" aria-label="Cargando inventario" className="h-10 w-32 animate-pulse rounded bg-neutral-200" />
        ) : (
          <>
            {soldOut ? <span className="text-sm font-medium text-red-700">Agotado</span> : null}
            <button
              type="button"
              aria-label="Disminuir cantidad"
              disabled={isChecking || quantity <= 1}
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="h-10 w-10 rounded border disabled:opacity-40"
            >
              −
            </button>
            <span role="status" aria-label="Cantidad" className="w-8 text-center">
              {quantity}
            </span>
            <button
              type="button"
              aria-label="Aumentar cantidad"
              disabled={isChecking || soldOut || quantity >= available}
              onClick={increment}
              className="h-10 w-10 rounded border disabled:opacity-40"
            >
              +
            </button>
          </>
        )}
        <button
          type="button"
          disabled={isChecking || soldOut || stock.isError}
          onClick={() => {
            onAdd?.(quantity);
            setQuantity(1);
          }}
          className="ml-2 h-10 whitespace-nowrap rounded bg-orange-600 px-4 text-white disabled:opacity-40"
        >
          Agregar al carrito
        </button>
      </div>
    </div>
  );
}
