import { create } from "zustand";
import { isDesktopViewport } from "@/lib/viewport";

export type SidePanelId = "cart" | "simulator";

interface SidePanelState {
  /** Which tab the panel shows. Switching tabs never hides the panel. */
  activePanel: SidePanelId;
  /** Phone sheet visibility (below 1024px). */
  isSheetOpen: boolean;
  /** Desktop column visibility (1024px and up). */
  isDesktopVisible: boolean;
  /** Shows the panel on the given tab, on whichever layout is active. */
  showPanel: (panel: SidePanelId) => void;
  /**
   * Opens the panel on this tab, or hides it when this tab is already showing.
   * One action serves both header buttons, so they behave the same on phone and desktop.
   */
  togglePanel: (panel: SidePanelId) => void;
  closePanel: () => void;
}

/**
 * Panel state is separate from cart data: the same panel also hosts the HTTP
 * simulator, and the sheet vs. column choice is a layout concern.
 */
export const useSidePanel = create<SidePanelState>()((set, get) => ({
  activePanel: "cart",
  isSheetOpen: false,
  isDesktopVisible: true,

  showPanel: (panel) =>
    set(
      isDesktopViewport()
        ? { activePanel: panel, isDesktopVisible: true }
        : { activePanel: panel, isSheetOpen: true },
    ),

  togglePanel: (panel) => {
    const desktop = isDesktopViewport();
    const { activePanel, isSheetOpen, isDesktopVisible } = get();
    const isShowing = activePanel === panel && (desktop ? isDesktopVisible : isSheetOpen);

    if (!isShowing) {
      get().showPanel(panel);
    } else {
      set(desktop ? { isDesktopVisible: false } : { isSheetOpen: false });
    }
  },

  closePanel: () => set({ isSheetOpen: false }),
}));
