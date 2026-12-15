import { describe, it, expect, beforeEach } from "vitest";
import { useCartStore } from "./cartStore";
import type { Product } from "@/features/products/model/types";

const pizza: Product = {
  id: "1", name: "Pizza de cebolla", priceCents: 6000,
  description: "", category: "pizza", imageUrl: "/food/pizza-de-cebolla.svg", rating: 5,
};
const salad: Product = {
  id: "4", name: "Ensalada fresca", priceCents: 1500,
  description: "", category: "ensaladas", imageUrl: "/food/ensalada-fresca.svg", rating: 4.6,
};

beforeEach(() => {
  useCartStore.getState().clear();
  useCartStore.setState({ paymentMethod: "efectivo", orderType: "dine_in", isOpen: false, isDesktopCartVisible: true });
});

describe("cartStore", () => {
  it("adds a new product with the requested quantity and its image", () => {
    useCartStore.getState().addItem(pizza, 2);

    expect(useCartStore.getState().items).toEqual([
      {
        productId: "1",
        name: "Pizza de cebolla",
        imageUrl: "/food/pizza-de-cebolla.svg",
        priceCents: 6000,
        quantity: 2,
      },
    ]);
  });

  it("merges quantities when the same product is added twice", () => {
    useCartStore.getState().addItem(pizza, 1);
    useCartStore.getState().addItem(pizza, 2);

    expect(useCartStore.getState().items).toHaveLength(1);
    expect(useCartStore.getState().items[0]?.quantity).toBe(3);
  });

  it("ignores additions with a quantity below one", () => {
    useCartStore.getState().addItem(pizza, 0);

    expect(useCartStore.getState().items).toEqual([]);
  });

  it("removes a single product by its id", () => {
    useCartStore.getState().addItem(pizza, 1);
    useCartStore.getState().addItem(salad, 1);
    useCartStore.getState().removeItem("1");

    expect(useCartStore.getState().items.map((i) => i.productId)).toEqual(["4"]);
  });

  it("never lets a quantity drop below one through setQuantity", () => {
    useCartStore.getState().addItem(pizza, 2);
    useCartStore.getState().setQuantity("1", 0);

    expect(useCartStore.getState().items[0]?.quantity).toBe(1);
  });

  it("stores the selected order type", () => {
    useCartStore.getState().setOrderType("delivery");

    expect(useCartStore.getState().orderType).toBe("delivery");
  });

  it("completeOrder empties the cart and records the confirmed order", () => {
    useCartStore.getState().addItem(pizza, 2);
    const order = { totalCents: 13600, itemCount: 2, paymentMethod: "efectivo" as const, orderType: "dine_in" as const };

    useCartStore.getState().completeOrder(order);

    expect(useCartStore.getState()).toMatchObject({ items: [], lastOrder: order });
  });

  it("toggleCart flips the mobile sheet and the desktop column together", () => {
    useCartStore.getState().toggleCart();
    expect(useCartStore.getState()).toMatchObject({ isOpen: true, isDesktopCartVisible: false });

    useCartStore.getState().toggleCart();
    expect(useCartStore.getState()).toMatchObject({ isOpen: false, isDesktopCartVisible: true });
  });
});
