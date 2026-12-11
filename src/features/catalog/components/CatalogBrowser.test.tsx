import { describe, it, expect } from "vitest";
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithQuery } from "@/test/utils";
import { CatalogBrowser } from "./CatalogBrowser";

describe("CatalogBrowser", () => {
  it("offers one chip per category present in the catalog, plus All", async () => {
    renderWithQuery(<CatalogBrowser />);

    const filter = screen.getByRole("group", { name: /categorías/i });
    expect(within(filter).getByRole("button", { name: "Todos" })).toBeInTheDocument();
    // Chips appear once the catalog loads, so wait for them rather than reading early.
    expect(await within(filter).findByRole("button", { name: "Pizza" })).toBeInTheDocument();
    expect(within(filter).getByRole("button", { name: "Mariscos" })).toBeInTheDocument();
  });

  it("filters the grid when a category chip is selected", async () => {
    renderWithQuery(<CatalogBrowser />);

    await screen.findByText("Pizza de cebolla");
    await userEvent.click(screen.getByRole("button", { name: "Pizza" }));

    expect(screen.getByRole("heading", { name: "Pizza de cebolla" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Ensalada fresca" })).not.toBeInTheDocument();
  });

  it("filters by the search box and keeps the query in the input", async () => {
    renderWithQuery(<CatalogBrowser />);

    await screen.findByText("Pizza de cebolla");
    await userEvent.type(screen.getByRole("searchbox", { name: /buscar/i }), "ensalada");

    expect(screen.getByRole("searchbox", { name: /buscar/i })).toHaveValue("ensalada");
    expect(screen.queryByRole("heading", { name: "Pizza de cebolla" })).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Ensalada fresca" })).toBeInTheDocument();
  });
});
