import { describe, it, expect, beforeEach } from "vitest";
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithQuery } from "@/test/utils";
import { useCartStore } from "../store/cartStore";
import { CartPanel } from "./CartPanel";
import type { Product } from "@/features/products/model/types";

const pizza: Product = {
  id: "1", name: "Pizza de cebolla", priceCents: 6000,
  description: "", category: "pizza", imageUrl: "", rating: 5,
};

beforeEach(() => {
  useCartStore.setState({ items: [], paymentMethod: "efectivo", isOpen: false });
});

describe("CartPanel", () => {
  it("shows an empty state and a disabled checkout when nothing is added", () => {
    renderWithQuery(<CartPanel />);

    expect(screen.getByText(/tu carrito está vacío/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Pagar" })).toBeDisabled();
  });

  it("lists items with subtotal, IVA and total", () => {
    useCartStore.getState().addItem(pizza, 2);
    renderWithQuery(<CartPanel />);

    expect(screen.getByText("Pizza de cebolla")).toBeInTheDocument();
    expect(screen.getByText("Subtotal").nextElementSibling).toHaveTextContent("$120.00");
    expect(screen.getByText("IVA").nextElementSibling).toHaveTextContent("$15.60");
    expect(screen.getByText("Total").nextElementSibling).toHaveTextContent("$135.60");
  });

  it("increments and decrements a line, never below one", async () => {
    useCartStore.getState().addItem(pizza, 1);
    renderWithQuery(<CartPanel />);

    await userEvent.click(screen.getByRole("button", { name: "Aumentar cantidad de Pizza de cebolla" }));
    expect(useCartStore.getState().items[0]?.quantity).toBe(2);

    const decrement = screen.getByRole("button", { name: "Disminuir cantidad de Pizza de cebolla" });
    await userEvent.click(decrement);
    await userEvent.click(decrement);
    expect(useCartStore.getState().items[0]?.quantity).toBe(1);
  });

  it("lets the user choose a payment method", async () => {
    renderWithQuery(<CartPanel />);

    await userEvent.click(screen.getByRole("radio", { name: "Débito" }));

    expect(useCartStore.getState().paymentMethod).toBe("debito");
  });

  it("confirms the order on checkout and empties the cart", async () => {
    useCartStore.getState().addItem(pizza, 1);
    renderWithQuery(<CartPanel />);

    await userEvent.click(screen.getByRole("button", { name: "Pagar" }));

    expect(screen.getByRole("status")).toHaveTextContent(/pedido confirmado/i);
    expect(screen.getByText(/tu carrito está vacío/i)).toBeInTheDocument();
  });

  it("removes a single line from the cart", async () => {
    useCartStore.getState().addItem(pizza, 1);
    renderWithQuery(<CartPanel />);

    const list = screen.getByRole("list", { name: /productos en el carrito/i });
    await userEvent.click(within(list).getByRole("button", { name: "Quitar Pizza de cebolla" }));

    expect(useCartStore.getState().items).toEqual([]);
  });
});
