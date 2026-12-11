"use client";

import { useEffect, useState, type ReactNode } from "react";

/**
 * Starts the simulated backend in the browser before any query runs.
 * Without this gate, the first requests would hit the network before MSW
 * is listening and fail in a way that looks like a real outage.
 */
export function MockingGate({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;

    async function start() {
      const { worker } = await import("@/mocks/browser");
      await worker.start({
        onUnhandledRequest: "bypass",
        serviceWorker: { url: "/mockServiceWorker.js" },
      });
      if (active) setReady(true);
    }

    start();
    return () => {
      active = false;
    };
  }, []);

  if (!ready) {
    return (
      <div role="status" aria-label="Preparando la demo" className="p-6 text-neutral-500">
        Preparando la demo…
      </div>
    );
  }

  return <>{children}</>;
}
