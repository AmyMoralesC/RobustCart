import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { useSidePanel } from "./sidePanelStore";

/** Stubs matchMedia so the store sees a desktop (true) or phone (false) viewport. */
function setDesktop(isDesktop: boolean) {
  window.matchMedia = (query: string) =>
    ({ matches: isDesktop, media: query, addEventListener: vi.fn(), removeEventListener: vi.fn() }) as unknown as MediaQueryList;
}

beforeEach(() => {
  useSidePanel.setState({ activePanel: "cart", isSheetOpen: false, isDesktopVisible: true });
});

afterEach(() => {
  setDesktop(false);
});

describe("useSidePanel on desktop", () => {
  it("hides the column when the same tab is toggled again", () => {
    setDesktop(true);

    useSidePanel.getState().togglePanel("cart");

    expect(useSidePanel.getState().isDesktopVisible).toBe(false);
  });

  it("switches to the other tab and keeps the column open", () => {
    setDesktop(true);

    useSidePanel.getState().togglePanel("simulator");

    expect(useSidePanel.getState()).toMatchObject({ activePanel: "simulator", isDesktopVisible: true });
  });
});

describe("useSidePanel on phones", () => {
  it("opens the sheet on the requested tab when it was closed", () => {
    setDesktop(false);
    useSidePanel.setState({ isSheetOpen: false });

    useSidePanel.getState().togglePanel("cart");

    expect(useSidePanel.getState()).toMatchObject({ activePanel: "cart", isSheetOpen: true });
  });

  it("closes the sheet when its tab is toggled while open", () => {
    setDesktop(false);
    useSidePanel.setState({ isSheetOpen: true });

    useSidePanel.getState().togglePanel("cart");

    expect(useSidePanel.getState().isSheetOpen).toBe(false);
  });

  it("closePanel only affects the phone sheet", () => {
    useSidePanel.setState({ isSheetOpen: true, isDesktopVisible: true });

    useSidePanel.getState().closePanel();

    expect(useSidePanel.getState()).toMatchObject({ isSheetOpen: false, isDesktopVisible: true });
  });
});
