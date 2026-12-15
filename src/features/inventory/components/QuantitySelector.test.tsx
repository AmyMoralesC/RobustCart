import { describe, it, expect } from "vitest";
import { screen, fireEvent, waitFor } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import userEvent from "@testing-library/user-event";
import { renderWithQuery } from "@/test/utils";
import { useRequestLog } from "@/features/simulator/store/requestLog";
import { useSimulatorStore } from "@/features/simulator/store/simulatorStore";

const inventoryCalls = () =>
  useRequestLog.getState().entries.filter((entry) => entry.path.startsWith("/inventory/"));
import { QuantitySelector } from "./QuantitySelector";

// Product 1 has 3 units in stock (see stockFor in mocks/handlers).
const PRODUCT_WITH_STOCK = 1;
// Product 5 is sold out (0 units).
const PRODUCT_SOLD_OUT = 5;

describe("QuantitySelector", () => {
  it("shows a skeleton and disables the add button while the stock request is in flight", async () => {
    useSimulatorStore.setState({ latencyMs: 200 });
    renderWithQuery(<QuantitySelector productId={PRODUCT_WITH_STOCK} />);

    expect(screen.getByRole("status", { name: /cargando inventario/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /agregar al carrito/i })).toBeDisabled();

    await waitFor(() =>
      expect(screen.getByRole("button", { name: /agregar al carrito/i })).toBeEnabled(),
    );
  });

  it("shows the empty state and blocks adding when the product is sold out", async () => {
    renderWithQuery(<QuantitySelector productId={PRODUCT_SOLD_OUT} />);

    expect(await screen.findByText(/agotado/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /aumentar cantidad/i })).toBeDisabled();
    expect(screen.getByRole("button", { name: /agregar al carrito/i })).toBeDisabled();
  });

  it("shows an error with a retry action when the server returns 500", async () => {
    useSimulatorStore.setState({ outcome: { kind: "status", code: 500 } });
    renderWithQuery(<QuantitySelector productId={PRODUCT_WITH_STOCK} />);

    expect(await screen.findByRole("alert")).toHaveTextContent(/no pudimos verificar el inventario/i);
    expect(screen.getByRole("button", { name: /reintentar/i })).toBeInTheDocument();
  });

  it("treats an empty 200 body as an error instead of as zero stock", async () => {
    useSimulatorStore.setState({ outcome: { kind: "empty" } });
    renderWithQuery(<QuantitySelector productId={PRODUCT_WITH_STOCK} />);

    expect(await screen.findByRole("alert")).toBeInTheDocument();
    expect(screen.queryByText(/agotado/i)).not.toBeInTheDocument();
  });

  it("ignores rapid repeated clicks: one request in flight, quantity advances by one", async () => {
    useSimulatorStore.setState({ latencyMs: 100 });
    renderWithQuery(<QuantitySelector productId={PRODUCT_WITH_STOCK} />);
    await screen.findByRole("button", { name: /aumentar cantidad/i });
    await waitFor(() => expect(screen.getByRole("button", { name: /aumentar cantidad/i })).toBeEnabled());
    useRequestLog.getState().clear();

    const increment = screen.getByRole("button", { name: /aumentar cantidad/i });
    fireEvent.click(increment);
    fireEvent.click(increment);
    fireEvent.click(increment);
    fireEvent.click(increment);
    fireEvent.click(increment);

    // Wait for the outcome, not for the button state: the disabled flag can
    // land after a naive "is enabled" check has already passed.
    await waitFor(() =>
      expect(screen.getByRole("status", { name: /cantidad/i })).toHaveTextContent("2"),
    );
    expect(inventoryCalls()).toHaveLength(1);
  });

  it("reports the chosen quantity on add and resets the selector to one", async () => {
    const received: number[] = [];
    renderWithQuery(<QuantitySelector productId={PRODUCT_WITH_STOCK} onAdd={(q) => received.push(q)} />);
    const increment = await screen.findByRole("button", { name: /aumentar cantidad/i });
    await waitFor(() => expect(increment).toBeEnabled());

    await userEvent.click(increment);
    await waitFor(() => expect(screen.getByRole("status", { name: /cantidad/i })).toHaveTextContent("2"));
    await userEvent.click(screen.getByRole("button", { name: /agregar al carrito/i }));

    expect(received).toEqual([2]);
    expect(screen.getByRole("status", { name: /cantidad/i })).toHaveTextContent("1");
  });

  it("exposes accessible names on the increment and decrement buttons", async () => {
    renderWithQuery(<QuantitySelector productId={PRODUCT_WITH_STOCK} />);
    await screen.findByRole("button", { name: /aumentar cantidad/i });

    expect(screen.getByRole("button", { name: /aumentar cantidad/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /disminuir cantidad/i })).toBeInTheDocument();
  });
});
