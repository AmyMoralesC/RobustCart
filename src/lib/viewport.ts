/** Matches the Tailwind `lg` breakpoint, where the side panel becomes a column. */
export const DESKTOP_QUERY = "(min-width: 1024px)";

/** True on desktop-sized screens. Used by actions that must open a sheet on phones and a column on desktop. */
export function isDesktopViewport(): boolean {
  return window.matchMedia(DESKTOP_QUERY).matches;
}
