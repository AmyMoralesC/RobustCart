/**
 * Base URL of the simulated backend. It does not exist on the network: MSW
 * answers every request to it, in tests and in the browser.
 */
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "https://api.robustcart.demo";
