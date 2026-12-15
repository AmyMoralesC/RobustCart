import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterAll, afterEach, beforeAll } from "vitest";
import { server } from "@/mocks/server";
import { useRequestLog } from "@/features/simulator/store/requestLog";
import { useSimulatorStore } from "@/features/simulator/store/simulatorStore";

// Fail loudly on any request we did not mock. Silent passthrough would hide
// real network calls from the test suite.
beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
afterEach(() => {
  // globals are off, so RTL does not clean up on its own between tests.
  cleanup();
  server.resetHandlers();
  useSimulatorStore.getState().reset();
  useRequestLog.getState().clear();
});
afterAll(() => server.close());
