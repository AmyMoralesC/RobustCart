import type { OrderType, PaymentMethod } from "./store/cartStore";

export const ORDER_TYPE_OPTIONS: readonly { value: OrderType; label: string }[] = [
  { value: "dine_in", label: "Comer aquí" },
  { value: "takeout", label: "Para llevar" },
  { value: "delivery", label: "Domicilio" },
];

export const PAYMENT_OPTIONS: readonly { value: PaymentMethod; label: string }[] = [
  { value: "efectivo", label: "Efectivo" },
  { value: "debito", label: "Débito" },
  { value: "ewallet", label: "E-Wallet" },
];
