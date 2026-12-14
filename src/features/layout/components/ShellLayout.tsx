"use client";

import type { ReactNode } from "react";
import { useCartStore } from "@/features/cart/store/cartStore";

interface ShellLayoutProps {
  header: ReactNode;
  filters: ReactNode;
  children: ReactNode;
  cart: ReactNode;
}

/**
 * Grid shell. The cart column is dropped from the grid when hidden, so the
 * catalog takes the space instead of leaving an empty gap.
 */
export function ShellLayout({ header, filters, children, cart }: ShellLayoutProps) {
  const isDesktopCartVisible = useCartStore((state) => state.isDesktopCartVisible);
  const columns = isDesktopCartVisible
    ? "lg:grid-cols-[260px_minmax(0,1fr)_380px]"
    : "lg:grid-cols-[260px_minmax(0,1fr)]";

  return (
    <div className={`flex min-h-dvh flex-col lg:grid lg:h-dvh lg:grid-rows-[auto_minmax(0,1fr)] lg:overflow-hidden ${columns}`}>
      {header}
      {filters}
      {children}
      {cart}
    </div>
  );
}
