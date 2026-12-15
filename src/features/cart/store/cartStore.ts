import { create } from "zustand";
import type { Product } from "@/features/products/model/types";
import { computeTotals } from "../utils/totals";

export type PaymentMethod = "efectivo" | "debito" | "ewallet";
export type OrderType = "dine_in" | "takeout" | "delivery";

export interface CartItem {
  productId: string;
  name: string;
  imageUrl: string;
  priceCents: number;
  quantity: number;
}

export interface Order {
  totalCents: number;
  itemCount: number;
  paymentMethod: PaymentMethod;
  orderType: OrderType;
}

interface CartState {
  items: CartItem[];
  paymentMethod: PaymentMethod;
  orderType: OrderType;
  /** Mobile sheet state. Hidden by default below 1024px. */
  isOpen: boolean;
  /** Desktop column state. Visible by default; the cart button can hide it. */
  isDesktopCartVisible: boolean;
  /** Most recent confirmed purchase, shown as a notice above every view. */
  lastOrder: Order | null;
  dismissLastOrder: () => void;
  addItem: (product: Product, quantity: number) => void;
  setQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  setPaymentMethod: (method: PaymentMethod) => void;
  setOrderType: (type: OrderType) => void;
  setOpen: (open: boolean) => void;
  /** Opens or closes the cart on every screen size with one control. */
  toggleCart: () => void;
  checkout: () => Order | null;
  clear: () => void;
}

/**
 * Client-side cart. It holds UI state, not server state, so Zustand fits here
 * better than TanStack Query. Stock is verified when adding, not stored here.
 */
export const useCartStore = create<CartState>()((set, get) => ({
  items: [],
  paymentMethod: "efectivo",
  orderType: "dine_in",
  isOpen: false,
  isDesktopCartVisible: true,
  lastOrder: null,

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
          {
            productId: product.id,
            name: product.name,
            imageUrl: product.imageUrl,
            priceCents: product.priceCents,
            quantity,
          },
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

  setOrderType: (orderType) => set({ orderType }),

  setOpen: (isOpen) => set({ isOpen }),

  toggleCart: () =>
    set((state) => ({
      isOpen: !state.isOpen,
      isDesktopCartVisible: !state.isDesktopCartVisible,
    })),

  checkout: () => {
    const { items, paymentMethod, orderType } = get();
    if (items.length === 0) return null;

    const { totalCents } = computeTotals(items);
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const order: Order = { totalCents, itemCount, paymentMethod, orderType };
    set({ items: [], lastOrder: order });

    return order;
  },

  dismissLastOrder: () => set({ lastOrder: null }),

  clear: () => set({ items: [] }),
}));
