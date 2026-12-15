import { describe, it, expect, beforeEach } from "vitest";
import { fireEvent, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithQuery } from "@/test/utils";
import { useCatalogFilters } from "../store/catalogFilters";
import { CatalogBrowser } from "./CatalogBrowser";
import { FilterSidebar } from "./FilterSidebar";

function renderCatalog() {
  return renderWithQuery(
    <>
      <FilterSidebar />
      <CatalogBrowser />
    </>,
  );
}

beforeEach(() => {
  useCatalogFilters.getState().reset();
});

describe("catalog filters", () => {
  it("lists one checkbox per category present in the catalog", async () => {
    renderCatalog();

    expect(await screen.findByRole("checkbox", { name: /^Pizza/ })).toBeInTheDocument();
    expect(screen.getByRole("checkbox", { name: /^Ensaladas/ })).toBeInTheDocument();
  });

  it("filters the grid when a category checkbox is checked", async () => {
    renderCatalog();
    await screen.findByRole("heading", { name: "Ensalada fresca" });

    await userEvent.click(screen.getByRole("checkbox", { name: /^Pizza/ }));

    expect(screen.getByRole("heading", { name: "Pizza de cebolla" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Ensalada fresca" })).not.toBeInTheDocument();
  });

  it("filters by the maximum price", async () => {
    renderCatalog();
    await screen.findByRole("heading", { name: "Pizza de cebolla" });

    fireEvent.change(screen.getByRole("slider"), { target: { value: "200000" } });

    expect(screen.queryByRole("heading", { name: "Pizza de cebolla" })).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Ensalada fresca" })).toBeInTheDocument();
  });

  it("filters by the search box", async () => {
    renderCatalog();
    await screen.findByRole("heading", { name: "Pizza de cebolla" });

    await userEvent.type(screen.getByRole("searchbox", { name: /buscar/i }), "ensalada");

    expect(screen.getByRole("searchbox", { name: /buscar/i })).toHaveValue("ensalada");
    expect(screen.queryByRole("heading", { name: "Pizza de cebolla" })).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Ensalada fresca" })).toBeInTheDocument();
  });

  it("restores every product when the filters are cleared", async () => {
    renderCatalog();
    await screen.findByRole("heading", { name: "Ensalada fresca" });
    await userEvent.click(screen.getByRole("checkbox", { name: /^Pizza/ }));

    await userEvent.click(screen.getByRole("button", { name: "Limpiar todo" }));

    expect(screen.getByRole("checkbox", { name: /^Pizza/ })).not.toBeChecked();
    expect(screen.getByRole("heading", { name: "Ensalada fresca" })).toBeInTheDocument();
  });
});
