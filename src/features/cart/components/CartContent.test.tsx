import { describe, it, expect, beforeEach } from "vitest";
import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithQuery } from "@/test/utils";
import { useCartStore } from "../store/cartStore";
import { CartContent } from "./CartContent";
import { formatCents } from "@/lib/money";
import type { Product } from "@/features/products/model/types";

const pizza: Product = {
  id: "1", name: "Pizza de cebolla", priceCents: 6000,
  description: "", category: "pizza", imageUrl: "/food/pizza-de-cebolla.svg", rating: 5,
};

beforeEach(() => {
  useCartStore.setState({ items: [], paymentMethod: "efectivo", orderType: "dine_in" });
});

describe("CartContent", () => {
  it("shows an empty state and a disabled checkout when nothing is added", () => {
    renderWithQuery(<CartContent />);

    expect(screen.getByText(/tu carrito está vacío/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Pagar" })).toBeDisabled();
  });

  it("lists items with subtotal, IVA and total", () => {
    useCartStore.getState().addItem(pizza, 2);
    renderWithQuery(<CartContent />);

    expect(screen.getByText("Artículos").nextElementSibling?.textContent).toBe(formatCents(12000));
    expect(screen.getByText("IVA").nextElementSibling?.textContent).toBe(formatCents(1600));
    expect(screen.getByText("Total").nextElementSibling?.textContent).toBe(formatCents(13600));
  });

  it("increments and decrements a line, never below one", async () => {
    useCartStore.getState().addItem(pizza, 1);
    renderWithQuery(<CartContent />);

    await userEvent.click(screen.getByRole("button", { name: "Aumentar cantidad de Pizza de cebolla" }));
    expect(useCartStore.getState().items[0]?.quantity).toBe(2);

    const decrement = screen.getByRole("button", { name: "Disminuir cantidad de Pizza de cebolla" });
    await userEvent.click(decrement);
    await userEvent.click(decrement);
    expect(useCartStore.getState().items[0]?.quantity).toBe(1);
  });

  it("lets the user choose a payment method", async () => {
    renderWithQuery(<CartContent />);

    await userEvent.click(screen.getByRole("radio", { name: "Débito" }));

    expect(useCartStore.getState().paymentMethod).toBe("debito");
  });

  it("lets the user choose an order type", async () => {
    renderWithQuery(<CartContent />);

    await userEvent.click(screen.getByRole("radio", { name: "Para llevar" }));

    expect(useCartStore.getState().orderType).toBe("takeout");
  });

  it("empties the cart and records the order once the server confirms it", async () => {
    useCartStore.getState().addItem(pizza, 1);
    renderWithQuery(<CartContent />);

    await userEvent.click(screen.getByRole("button", { name: "Pagar" }));

    await waitFor(() => expect(useCartStore.getState().lastOrder).toMatchObject({ itemCount: 1 }));
    expect(screen.getByText(/tu carrito está vacío/i)).toBeInTheDocument();
  });

  it("removes a single line from the cart", async () => {
    useCartStore.getState().addItem(pizza, 1);
    renderWithQuery(<CartContent />);

    const list = screen.getByRole("list", { name: /productos en el carrito/i });
    await userEvent.click(within(list).getByRole("button", { name: "Quitar Pizza de cebolla" }));

    expect(useCartStore.getState().items).toEqual([]);
  });
});
