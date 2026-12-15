import { describe, it, expect, beforeEach } from "vitest";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithQuery } from "@/test/utils";
import { useSimulatorStore } from "@/features/simulator/store/simulatorStore";
import { useCartStore } from "../store/cartStore";
import { SubmitOrderButton } from "./SubmitOrderButton";

const pizza = {
  id: "1",
  name: "Pizza de cebolla",
  imageUrl: "/food/pizza.svg",
  priceCents: 650000,
  category: "pizza",
  rating: 5,
  description: "",
  isAvailable: true,
};

beforeEach(() => {
  useCartStore.setState({ items: [], lastOrder: null });
  useCartStore.getState().addItem(pizza as never, 1);
});

describe("SubmitOrderButton", () => {
  it("keeps the cart and offers a retry when the server rejects the order", async () => {
    useSimulatorStore.setState({ outcome: { kind: "status", code: 500 } });
    renderWithQuery(<SubmitOrderButton disabled={false} />);

    await userEvent.click(screen.getByRole("button", { name: "Pagar" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(/tu carrito sigue guardado/i);
    expect(useCartStore.getState().items).toHaveLength(1);
    expect(screen.getByRole("button", { name: "Reintentar pago" })).toBeEnabled();
  });

  it("clears the cart once the retry succeeds", async () => {
    useSimulatorStore.setState({ outcome: { kind: "status", code: 503 } });
    renderWithQuery(<SubmitOrderButton disabled={false} />);
    await userEvent.click(screen.getByRole("button", { name: "Pagar" }));
    await screen.findByRole("alert");

    useSimulatorStore.getState().reset();
    await userEvent.click(screen.getByRole("button", { name: "Reintentar pago" }));

    await waitFor(() => expect(useCartStore.getState().items).toHaveLength(0));
    expect(useCartStore.getState().lastOrder).toMatchObject({ itemCount: 1 });
  });

  it("treats a damaged 200 body as a failure, not as a confirmed order", async () => {
    useSimulatorStore.setState({ outcome: { kind: "malformed" } });
    renderWithQuery(<SubmitOrderButton disabled={false} />);

    await userEvent.click(screen.getByRole("button", { name: "Pagar" }));

    expect(await screen.findByRole("alert")).toBeInTheDocument();
    expect(useCartStore.getState().lastOrder).toBeNull();
  });
});
