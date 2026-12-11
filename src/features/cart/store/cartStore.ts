import { create } from "zustand";
import type { Product } from "@/features/products/model/types";
import { computeTotals } from "../utils/totals";

export type PaymentMethod = "efectivo" | "debito" | "ewallet";

export interface CartItem {
  productId: string;
  name: string;
  priceCents: number;
  quantity: number;
}

export interface Order {
  totalCents: number;
  itemCount: number;
  paymentMethod: PaymentMethod;
}

interface CartState {
  items: CartItem[];
  paymentMethod: PaymentMethod;
  /** Only used on small screens, where the cart is a bottom sheet. */
  isOpen: boolean;
  addItem: (product: Product, quantity: number) => void;
  setQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  setPaymentMethod: (method: PaymentMethod) => void;
  setOpen: (open: boolean) => void;
  checkout: () => Order | null;
  clear: () => void;
}

const initialState = {
  items: [] as CartItem[],
  paymentMethod: "efectivo" as PaymentMethod,
  isOpen: false,
};

/**
 * Client-side cart. It holds UI state, not server state, so Zustand fits here
 * better than TanStack Query. Stock is verified when adding, not stored here.
 */
export const useCartStore = create<CartState>()((set, get) => ({
  ...initialState,

  addItem: (product, quantity) => {
    if (quantity < 1) return;

    set((state) => {
      const existing = state.items.find((item) => item.productId === product.id);
      if (existing) {
        return {
          items: state.items.map((item) =>
            item.productId === product.id ? { ...item, quantity: item.quantity + quantity } : item,
          ),
        };
      }
      return {
        items: [
          ...state.items,
          { productId: product.id, name: product.name, priceCents: product.priceCents, quantity },
        ],
      };
    });
  },

  setQuantity: (productId, quantity) =>
    set((state) => ({
      items: state.items.map((item) =>
        item.productId === productId ? { ...item, quantity: Math.max(1, quantity) } : item,
      ),
    })),

  removeItem: (productId) =>
    set((state) => ({ items: state.items.filter((item) => item.productId !== productId) })),

  setPaymentMethod: (paymentMethod) => set({ paymentMethod }),

  setOpen: (isOpen) => set({ isOpen }),

  checkout: () => {
    const { items, paymentMethod } = get();
    if (items.length === 0) return null;

    const { totalCents } = computeTotals(items);
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    set({ items: [] });

    return { totalCents, itemCount, paymentMethod };
  },

  clear: () => set({ items: [] }),
}));
