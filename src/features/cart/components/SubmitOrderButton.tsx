"use client";

import { useCartStore } from "../store/cartStore";
import { buildOrderRequest } from "../utils/buildOrder";
import { useSubmitOrder } from "../hooks/useSubmitOrder";

interface SubmitOrderButtonProps {
  disabled: boolean;
}

/**
 * Pay action. Failures are announced by a notice, so this button only changes
 * its label; the footer keeps the same height and nothing else moves.
 */
export function SubmitOrderButton({ disabled }: SubmitOrderButtonProps) {
  const submit = useSubmitOrder();

  function handleClick() {
    const request = buildOrderRequest(useCartStore.getState());
    if (request) submit.mutate(request);
  }

  const label = submit.isPending ? "Enviando pedido…" : submit.isError ? "Reintentar pago" : "Pagar";

  return (
    <button
      type="button"
      disabled={disabled || submit.isPending}
      aria-busy={submit.isPending}
      onClick={handleClick}
      className="h-12 w-full rounded-xl bg-brand font-semibold text-white transition-colors hover:bg-brand-strong disabled:bg-line disabled:text-muted"
    >
      {label}
    </button>
  );
}
