import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CartPanel } from "./CartPanel";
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

beforeEach(() => {
  vi.useFakeTimers({ shouldAdvanceTime: true });
  useCartStore.setState({ items: [], isOpen: false, isDesktopCartVisible: true });
});

afterEach(() => {
  vi.useRealTimers();
});

describe("CartPanel confirmation", () => {
  it("clears the confirmation message after a few seconds", async () => {
    useCartStore.getState().addItem(product as never, 1);
    render(<CartPanel />);

    await userEvent.click(screen.getByRole("button", { name: "Pagar" }));
    expect(screen.getByRole("status")).toHaveTextContent(/pedido confirmado/i);

    act(() => {
      vi.advanceTimersByTime(4000);
    });
    expect(screen.queryByText(/pedido confirmado/i)).not.toBeInTheDocument();
  });
});
