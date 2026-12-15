import { describe, it, expect, beforeEach } from "vitest";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithQuery } from "@/test/utils";
import { useSimulatorStore } from "@/features/simulator/store/simulatorStore";
import { useNoticeStore } from "@/features/notifications/store/noticeStore";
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
  useCartStore.setState({ items: [] });
  useNoticeStore.setState({ notice: null });
  useCartStore.getState().addItem(pizza as never, 1);
});

describe("SubmitOrderButton", () => {
  it("keeps the cart and announces a 403 with its own message", async () => {
    useSimulatorStore.setState({ outcome: { kind: "status", code: 403 } });
    renderWithQuery(<SubmitOrderButton disabled={false} />);

    await userEvent.click(screen.getByRole("button", { name: "Pagar" }));

    await waitFor(() => expect(useNoticeStore.getState().notice?.tone).toBe("error"));
    expect(useNoticeStore.getState().notice?.description).toMatch(/no estás autorizado/i);
    expect(useCartStore.getState().items).toHaveLength(1);
    expect(screen.getByRole("button", { name: "Reintentar pago" })).toBeEnabled();
  });

  it("clears the cart and announces success once the retry works", async () => {
    useSimulatorStore.setState({ outcome: { kind: "status", code: 503 } });
    renderWithQuery(<SubmitOrderButton disabled={false} />);
    await userEvent.click(screen.getByRole("button", { name: "Pagar" }));
    await waitFor(() => expect(useNoticeStore.getState().notice).not.toBeNull());

    useSimulatorStore.getState().reset();
    await userEvent.click(screen.getByRole("button", { name: "Reintentar pago" }));

    await waitFor(() => expect(useCartStore.getState().items).toHaveLength(0));
    expect(useNoticeStore.getState().notice).toMatchObject({ tone: "success", title: "Pedido confirmado" });
  });

  it("treats a damaged 200 body as a failure, not as a confirmed order", async () => {
    useSimulatorStore.setState({ outcome: { kind: "malformed" } });
    renderWithQuery(<SubmitOrderButton disabled={false} />);

    await userEvent.click(screen.getByRole("button", { name: "Pagar" }));

    await waitFor(() => expect(useNoticeStore.getState().notice?.title).toBe("Confirmación incompleta"));
    expect(useCartStore.getState().items).toHaveLength(1);
  });
});
