import { create } from "zustand";
import type { Product } from "@/features/products/model/types";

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
  addItem: (product: Product, quantity: number) => void;
  setQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  setPaymentMethod: (method: PaymentMethod) => void;
  setOrderType: (type: OrderType) => void;
  setOpen: (open: boolean) => void;
  /** Opens or closes the cart on every screen size with one control. */
  toggleCart: () => void;
  /** Called once the server has confirmed the order: empties the cart and records the summary. */
  completeOrder: (order: Order) => void;
  dismissLastOrder: () => void;
  clear: () => void;
}

/**
 * Client-side cart. It holds UI state, not server state, so Zustand fits here
 * better than TanStack Query. Stock is verified when adding, not stored here.
 */
export const useCartStore = create<CartState>()((set) => ({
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

  completeOrder: (order) => set({ items: [], lastOrder: order }),

  dismissLastOrder: () => set({ lastOrder: null }),

  clear: () => set({ items: [] }),
}));
