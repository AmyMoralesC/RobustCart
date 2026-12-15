"use client";

import { useEffect, useState, type ReactNode } from "react";

/**
 * Starts the simulated backend in the browser before any query runs, so the
 * first requests never race the worker's startup. If the worker fails, the
 * real error is shown instead of an endless loading message.
 */
export function MockingGate({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    import("@/mocks/browser")
      .then(({ startMocking }) => startMocking())
      .then(() => {
        if (active) setReady(true);
      })
      .catch((reason: unknown) => {
        if (active) setError(reason instanceof Error ? reason.message : String(reason));
      });

    return () => {
      active = false;
    };
  }, []);

  if (error) {
    return (
      <div role="alert" className="p-6 text-red-800">
        <p className="font-semibold">No pudimos iniciar la demo.</p>
        <p className="text-sm">{error}</p>
      </div>
    );
  }

  if (!ready) {
    return (
      <div role="status" aria-label="Preparando la demo" className="p-6 text-neutral-500">
        Preparando la demo…
      </div>
    );
  }

  return <>{children}</>;
}
