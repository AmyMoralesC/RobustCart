/**
 * Shape of a product as returned by FakeStoreAPI.
 * Ephemeral: this can change without touching the UI. Only the adapter reads it.
 */
export interface ApiProduct {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}
