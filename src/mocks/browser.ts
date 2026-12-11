import { setupWorker } from "msw/browser";
import { handlers } from "./handlers";

/** Service worker for the browser. Same handlers as tests, so dev and demo match tests. */
export const worker = setupWorker(...handlers);
