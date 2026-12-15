import { describe, it, expect, beforeEach } from "vitest";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import { renderWithQuery } from "@/test/utils";
import { server } from "@/mocks/server";
import { useCatalogFilters } from "../store/catalogFilters";
import { ProductGrid } from "./ProductGrid";

beforeEach(() => {
  useCatalogFilters.getState().reset();
});

describe("ProductGrid", () => {
  it("shows a loading skeleton before products arrive", () => {
    renderWithQuery(<ProductGrid />);

    expect(screen.getByRole("status", { name: /cargando productos/i })).toBeInTheDocument();
  });

  it("renders product names with prices in colones once loaded", async () => {
    renderWithQuery(<ProductGrid />);

    expect(await screen.findByText("Pizza de cebolla")).toBeInTheDocument();
    expect(screen.getByText(/₡\s?6\D?500/)).toBeInTheDocument();
  });

  it("shows an error with a working retry when the products request fails", async () => {
    server.use(http.get("*/products", () => new HttpResponse(null, { status: 500 })));
    renderWithQuery(<ProductGrid />);

    expect(await screen.findByRole("alert")).toHaveTextContent(/no pudimos cargar el menú/i);

    server.resetHandlers();
    await userEvent.click(screen.getByRole("button", { name: /reintentar/i }));

    expect(await screen.findByText("Pizza de cebolla")).toBeInTheDocument();
  });

  it("shows an empty state when the catalog has no products", async () => {
    server.use(http.get("*/products", () => HttpResponse.json([])));
    renderWithQuery(<ProductGrid />);

    expect(await screen.findByText(/no hay productos/i)).toBeInTheDocument();
  });

  it("shows a filter-specific empty state when nothing matches", async () => {
    useCatalogFilters.setState({ query: "zzz" });
    renderWithQuery(<ProductGrid />);

    expect(await screen.findByText(/no encontramos productos con esos filtros/i)).toBeInTheDocument();
    await waitFor(() => expect(screen.queryByText("Pizza de cebolla")).not.toBeInTheDocument());
  });
});
