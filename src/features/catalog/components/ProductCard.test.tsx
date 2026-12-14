import { beforeEach } from "vitest";
import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithQuery } from "@/test/utils";
import { formatCents } from "@/lib/money";
import type { Product } from "@/features/products/model/types";
import { ProductCard } from "./ProductCard";
import { useFavorites } from "../store/favorites";

const pizza: Product = {
  id: "1", name: "Pizza de cebolla", priceCents: 6000,
  description: "Con cebolla, queso y aceitunas", category: "pizza",
  imageUrl: "/food/pizza-de-cebolla.svg", rating: 5,
};

beforeEach(() => {
  useFavorites.setState({ ids: [] });
});

describe("ProductCard", () => {
  it("shows the name as a heading and the price in colones", () => {
    renderWithQuery(<ProductCard product={pizza} />);

    expect(screen.getByRole("heading", { name: "Pizza de cebolla" })).toBeInTheDocument();
    expect(screen.getByText(formatCents(6000))).toBeInTheDocument();
  });

  it("toggles the favorite state through aria-pressed without changing its label", async () => {
    renderWithQuery(<ProductCard product={pizza} />);
    const favorite = screen.getByRole("button", { name: "Guardar Pizza de cebolla en favoritos" });

    expect(favorite).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(favorite);
    expect(favorite).toHaveAttribute("aria-pressed", "true");
    expect(favorite).toHaveAccessibleName("Guardar Pizza de cebolla en favoritos");
  });
});
