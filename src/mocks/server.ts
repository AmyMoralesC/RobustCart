import { setupServer } from "msw/node";
import { handlers } from "./handlers";

/** Node server used by Vitest. Intercepts fetch at the network layer. */
export const server = setupServer(...handlers);
