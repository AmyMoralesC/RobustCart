import { setupWorker } from "msw/browser";
import { handlers } from "./handlers";

/** Service worker for the browser. Same handlers as tests, so dev and demo match tests. */
export const worker = setupWorker(...handlers);

let starting: Promise<void> | null = null;

/**
 * Starts the worker exactly once per page load. React Strict Mode runs effects
 * twice in development, and MSW throws if it is configured while already
 * enabled. Caching the promise makes the second call reuse the first one.
 */
export function startMocking(): Promise<void> {
  if (!starting) {
    starting = worker
      .start({
        onUnhandledRequest: "bypass",
        serviceWorker: { url: "/mockServiceWorker.js" },
      })
      .then(() => undefined);
  }
  return starting;
}
