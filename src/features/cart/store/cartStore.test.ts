import { describe, it, expect, beforeEach } from "vitest";
import { useCartStore } from "./cartStore";
import type { Product } from "@/features/products/model/types";

const pizza: Product = {
  id: "1", name: "Pizza de cebolla", priceCents: 6000,
  description: "", category: "pizza", imageUrl: "", rating: 5,
};
const salad: Product = {
  id: "4", name: "Ensalada fresca", priceCents: 1500,
  description: "", category: "ensaladas", imageUrl: "", rating: 4.6,
};

beforeEach(() => {
  useCartStore.getState().clear();
  useCartStore.setState({ paymentMethod: "efectivo", isOpen: false });
});

describe("cartStore", () => {
  it("adds a new product with the requested quantity", () => {
    useCartStore.getState().addItem(pizza, 2);

    expect(useCartStore.getState().items).toEqual([
      { productId: "1", name: "Pizza de cebolla", priceCents: 6000, quantity: 2 },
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

  it("checkout returns the order and empties the cart", () => {
    useCartStore.getState().addItem(pizza, 2);
    useCartStore.getState().setPaymentMethod("debito");

    const order = useCartStore.getState().checkout();

    expect(order).toEqual({ totalCents: 13560, itemCount: 2, paymentMethod: "debito" });
    expect(useCartStore.getState().items).toEqual([]);
  });

  it("checkout on an empty cart returns null and changes nothing", () => {
    expect(useCartStore.getState().checkout()).toBeNull();
  });
});
