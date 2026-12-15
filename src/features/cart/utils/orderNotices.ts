import { ApiError } from "@/lib/api-error";
import { formatCents } from "@/lib/money";
import { PAYMENT_OPTIONS } from "../constants";
import type { Order } from "../store/cartStore";

export interface NoticeCopy {
  title: string;
  description: string;
}

/** Copy for each HTTP status the order endpoint can return. The status code itself goes to the console, not the user. */
const COPY_BY_STATUS: Readonly<Record<number, NoticeCopy>> = {
  400: { title: "Pedido incompleto", description: "Revisa los datos de tu pedido e intenta otra vez." },
  401: { title: "Sesión vencida", description: "Tu sesión ya no es válida. Vuelve a iniciar sesión para pagar." },
  403: { title: "Compra no autorizada", description: "No estás autorizado para hacer esta compra." },
  404: { title: "Platillo no disponible", description: "Uno de los platillos ya no existe en el menú." },
  408: { title: "Se agotó el tiempo", description: "El servidor tardó demasiado en responder." },
  409: { title: "Conflicto con el pedido", description: "Otro pedido cambió un platillo. Revisa tu carrito." },
  422: { title: "Datos no válidos", description: "Algún dato del pedido no se pudo procesar." },
  429: { title: "Vas muy rápido", description: "Hiciste demasiados intentos. Espera unos segundos." },
  500: { title: "Error en la cocina", description: "Algo falló de nuestro lado." },
  502: { title: "Servicio caído", description: "No pudimos comunicarnos con el servidor de pedidos." },
  503: { title: "Servicio en mantenimiento", description: "Los pedidos no están disponibles en este momento." },
  504: { title: "Sin respuesta del servidor", description: "Tardó demasiado en confirmar el pedido." },
};

const DAMAGED_BODY: NoticeCopy = {
  title: "Confirmación incompleta",
  description: "Recibimos una respuesta incompleta del servidor.",
};
const NETWORK_FAILURE: NoticeCopy = {
  title: "Sin conexión",
  description: "No pudimos conectarnos con el servidor.",
};
const UNKNOWN_FAILURE: NoticeCopy = {
  title: "No pudimos confirmar tu pedido",
  description: "Intenta de nuevo en unos segundos.",
};

/** Maps a failed order request to a message the user can act on. Only the status drives the copy. */
export function failureNotice(error: unknown): NoticeCopy {
  const copy = failureCopy(error);
  return { title: copy.title, description: `${copy.description} Tu carrito sigue guardado.` };
}

function failureCopy(error: unknown): NoticeCopy {
  if (!(error instanceof ApiError)) return NETWORK_FAILURE;
  // A 200 that reached us broken is reported by ordersApi with status 200.
  if (error.status === 200) return DAMAGED_BODY;
  return COPY_BY_STATUS[error.status] ?? UNKNOWN_FAILURE;
}

/** Summary shown after the server confirms: item count, total and payment method. */
export function successNotice(order: Order): NoticeCopy {
  const paymentLabel = PAYMENT_OPTIONS.find((option) => option.value === order.paymentMethod)?.label ?? "";
  const products = order.itemCount === 1 ? "producto" : "productos";
  return {
    title: "Pedido confirmado",
    description: `${order.itemCount} ${products} · ${formatCents(order.totalCents)} · ${paymentLabel}`,
  };
}
