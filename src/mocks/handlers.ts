import { http, HttpResponse } from "msw";
import { productFixtures } from "./fixtures";

/**
 * Default, happy-path handlers. Failure scenarios are added per test with
 * server.use(...) so each test states exactly what the network does.
 */
export const handlers = [
  http.get("*/products", () => HttpResponse.json(productFixtures)),
];
