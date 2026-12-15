import type { SimulatedOutcome } from "./store/simulatorStore";

export interface ResponseOption {
  label: string;
  outcome: SimulatedOutcome;
}

export interface ResponseGroup {
  title: string;
  options: readonly ResponseOption[];
}

/** Reason phrases returned in the error body, the way a real API would. UI labels stay in Spanish. */
export const STATUS_TEXT: Readonly<Record<number, string>> = {
  400: "Bad Request",
  401: "Unauthorized",
  403: "Forbidden",
  404: "Not Found",
  408: "Request Timeout",
  409: "Conflict",
  422: "Unprocessable Entity",
  429: "Too Many Requests",
  500: "Internal Server Error",
  502: "Bad Gateway",
  503: "Service Unavailable",
  504: "Gateway Timeout",
};

const statusOption = (code: number, label: string): ResponseOption => ({
  label: `${code} ${label}`,
  outcome: { kind: "status", code },
});

/** 15 responses in total: the happy path, 8 client errors, 4 server errors and 2 damaged bodies. */
export const RESPONSE_GROUPS: readonly ResponseGroup[] = [
  {
    title: "Éxito",
    options: [{ label: "200 OK", outcome: { kind: "ok" } }],
  },
  {
    title: "Errores del cliente",
    options: [
      statusOption(400, "Solicitud incorrecta"),
      statusOption(401, "No autorizado"),
      statusOption(403, "Prohibido"),
      statusOption(404, "No encontrado"),
      statusOption(408, "Tiempo agotado"),
      statusOption(409, "Conflicto"),
      statusOption(422, "Datos no válidos"),
      statusOption(429, "Demasiadas solicitudes"),
    ],
  },
  {
    title: "Errores del servidor",
    options: [
      statusOption(500, "Error interno"),
      statusOption(502, "Puerta de enlace inválida"),
      statusOption(503, "Servicio no disponible"),
      statusOption(504, "Tiempo de espera del servidor"),
    ],
  },
  {
    title: "Respuestas dañadas",
    options: [
      { label: "Cuerpo vacío", outcome: { kind: "empty" } },
      { label: "JSON inválido", outcome: { kind: "malformed" } },
    ],
  },
];

export const MAX_LATENCY_MS = 3000;
export const LATENCY_STEP_MS = 100;
