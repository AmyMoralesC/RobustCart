"use client";

import type { ReactNode } from "react";
import { X } from "lucide-react";
import { useCartStore } from "@/features/cart/store/cartStore";
import { useSidePanel } from "../store/sidePanelStore";
import { SidePanelTabs } from "./SidePanelTabs";

interface SidePanelProps {
  cart: ReactNode;
  simulator: ReactNode;
}

/**
 * One panel for the cart and the HTTP simulator. It is a bottom sheet on
 * phones and a right-hand column on desktop; the body swaps with the tab.
 */
export function SidePanel({ cart, simulator }: SidePanelProps) {
  const activePanel = useSidePanel((state) => state.activePanel);
  const isSheetOpen = useSidePanel((state) => state.isSheetOpen);
  const isDesktopVisible = useSidePanel((state) => state.isDesktopVisible);
  const showPanel = useSidePanel((state) => state.showPanel);
  const closePanel = useSidePanel((state) => state.closePanel);
  const cartCount = useCartStore((state) => state.items.reduce((sum, item) => sum + item.quantity, 0));

  const mobileState = isSheetOpen ? "fixed inset-x-0 bottom-0 z-50 flex max-h-[85dvh] rounded-t-3xl" : "hidden";
  const desktopState = isDesktopVisible
    ? "lg:static lg:flex lg:h-full lg:max-h-none lg:rounded-none lg:border-l lg:border-line lg:shadow-none"
    : "lg:hidden";

  return (
    <>
      {isSheetOpen ? (
        <div aria-hidden="true" onClick={closePanel} className="fixed inset-0 z-40 bg-ink/40 lg:hidden" />
      ) : null}

      <aside
        aria-label="Panel lateral"
        className={`${mobileState} ${desktopState} min-h-0 flex-col bg-card shadow-2xl`}
      >
        <header className="flex shrink-0 items-center gap-2 px-4 pb-3 pt-4">
          <SidePanelTabs active={activePanel} cartCount={cartCount} onSelect={showPanel} />
          <button
            type="button"
            aria-label="Cerrar panel"
            onClick={closePanel}
            className="flex size-11 shrink-0 items-center justify-center rounded-xl text-ink hover:bg-surface lg:hidden"
          >
            <X aria-hidden="true" size={20} />
          </button>
        </header>

        <div
          id={`panel-${activePanel}`}
          role="tabpanel"
          aria-labelledby={`tab-${activePanel}`}
          className="flex min-h-0 flex-1 flex-col"
        >
          {activePanel === "cart" ? cart : simulator}
        </div>
      </aside>
    </>
  );
}
