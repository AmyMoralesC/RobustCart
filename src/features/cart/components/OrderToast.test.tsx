import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { act, screen } from "@testing-library/react";
import { renderWithQuery } from "@/test/utils";
import userEvent from "@testing-library/user-event";
import { CartPanel } from "./CartPanel";
import { OrderToast, ORDER_TOAST_MS } from "./OrderToast";
import { useCartStore } from "../store/cartStore";

const product = {
  id: "1",
  name: "Sopa de fideos",
  imageUrl: "/food/sopa.svg",
  priceCents: 500000,
  category: "fideos",
  rating: 4,
  description: "",
  isAvailable: true,
};

function renderCartWithToast() {
  return renderWithQuery(
    <>
      <CartPanel />
      <OrderToast />
    </>,
  );
}

beforeEach(() => {
  vi.useFakeTimers({ shouldAdvanceTime: true });
  useCartStore.setState({ items: [], isOpen: false, isDesktopCartVisible: true, lastOrder: null, paymentMethod: "debito" });
});

afterEach(() => {
  vi.useRealTimers();
});

describe("OrderToast", () => {
  it("announces the purchase with its total and payment method", async () => {
    useCartStore.getState().addItem(product as never, 1);
    renderCartWithToast();

    await userEvent.click(screen.getByRole("button", { name: "Pagar" }));

    await screen.findByText(/pedido confirmado/i);
    const notice = screen.getByRole("status");
    expect(notice).toHaveTextContent(/pedido confirmado/i);
    expect(notice).toHaveTextContent("Débito");
  });

  it("clears itself after the configured delay", async () => {
    useCartStore.getState().addItem(product as never, 1);
    renderCartWithToast();

    await userEvent.click(screen.getByRole("button", { name: "Pagar" }));
    await screen.findByText(/pedido confirmado/i);
    act(() => {
      vi.advanceTimersByTime(ORDER_TOAST_MS);
    });

    expect(screen.queryByText(/pedido confirmado/i)).not.toBeInTheDocument();
  });

  it("can be dismissed by the user", async () => {
    useCartStore.getState().addItem(product as never, 1);
    renderCartWithToast();

    await userEvent.click(screen.getByRole("button", { name: "Pagar" }));
    await userEvent.click(await screen.findByRole("button", { name: "Cerrar aviso" }));

    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });
});
