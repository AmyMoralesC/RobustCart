import { describe, it, expect } from "vitest";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import { renderWithQuery } from "@/test/utils";
import { server } from "@/mocks/server";
import { ProductGrid } from "./ProductGrid";

describe("ProductGrid", () => {
  it("shows a loading skeleton before products arrive", () => {
    renderWithQuery(<ProductGrid category={null} query="" />);

    expect(screen.getByRole("status", { name: /cargando productos/i })).toBeInTheDocument();
  });

  it("renders product names with formatted prices once loaded", async () => {
    renderWithQuery(<ProductGrid category={null} query="" />);

    expect(await screen.findByText("Pizza de cebolla")).toBeInTheDocument();
    expect(screen.getByText("$60.00")).toBeInTheDocument();
  });

  it("shows an error with a working retry when the products request fails", async () => {
    server.use(http.get("*/products", () => new HttpResponse(null, { status: 500 })));
    renderWithQuery(<ProductGrid category={null} query="" />);

    expect(await screen.findByRole("alert")).toHaveTextContent(/no pudimos cargar el menú/i);

    server.resetHandlers();
    await userEvent.click(screen.getByRole("button", { name: /reintentar/i }));

    expect(await screen.findByText("Pizza de cebolla")).toBeInTheDocument();
  });

  it("shows an empty state when the catalog has no products", async () => {
    server.use(http.get("*/products", () => HttpResponse.json([])));
    renderWithQuery(<ProductGrid category={null} query="" />);

    expect(await screen.findByText(/no hay productos/i)).toBeInTheDocument();
  });

  it("shows a search-specific empty state when the query matches nothing", async () => {
    renderWithQuery(<ProductGrid category={null} query="zzz" />);

    expect(await screen.findByText(/no encontramos productos para tu búsqueda/i)).toBeInTheDocument();
    await waitFor(() => expect(screen.queryByText("Pizza de cebolla")).not.toBeInTheDocument());
  });
});
