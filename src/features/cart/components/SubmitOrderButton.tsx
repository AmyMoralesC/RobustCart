"use client";

import { useCartStore } from "../store/cartStore";
import { buildOrderRequest } from "../utils/buildOrder";
import { useSubmitOrder } from "../hooks/useSubmitOrder";

interface SubmitOrderButtonProps {
  disabled: boolean;
}

/** Pay action with its pending and failed states. A failure keeps the cart and offers a retry. */
export function SubmitOrderButton({ disabled }: SubmitOrderButtonProps) {
  const submit = useSubmitOrder();

  function handleClick() {
    const request = buildOrderRequest(useCartStore.getState());
    if (request) submit.mutate(request);
  }

  const label = submit.isPending ? "Enviando pedido…" : submit.isError ? "Reintentar pago" : "Pagar";

  return (
    <>
      {submit.isError ? (
        <p role="alert" className="rounded-xl bg-danger-soft p-3 text-sm font-medium text-danger">
          No pudimos confirmar tu pedido. Tu carrito sigue guardado.
        </p>
      ) : null}
      <button
        type="button"
        disabled={disabled || submit.isPending}
        aria-busy={submit.isPending}
        onClick={handleClick}
        className="h-12 w-full rounded-xl bg-brand font-semibold text-white transition-colors hover:bg-brand-strong disabled:bg-line disabled:text-muted"
      >
        {label}
      </button>
    </>
  );
}
