import { useRequestLog } from "../store/requestLog";

/** Recent requests the app sent, with the status each one received. */
export function RequestLog() {
  const entries = useRequestLog((state) => state.entries);
  const clear = useRequestLog((state) => state.clear);

  return (
    <section aria-labelledby="request-log-title" className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <h3 id="request-log-title" className="text-sm font-semibold text-ink">
          Peticiones recientes
        </h3>
        {entries.length > 0 ? (
          <button type="button" onClick={clear} className="flex h-11 items-center text-sm font-semibold text-brand">
            Limpiar
          </button>
        ) : null}
      </div>

      {entries.length === 0 ? (
        <p className="rounded-xl bg-surface p-3 text-sm text-muted">Aún no hay peticiones. Navega el menú o paga un pedido.</p>
      ) : (
        <ul aria-label="Peticiones simuladas" className="flex flex-col gap-2">
          {entries.map((entry) => (
            <li key={entry.id} className="flex items-center gap-3 rounded-xl bg-surface px-3 py-2 text-sm">
              <span className={`min-w-12 rounded-lg px-2 py-0.5 text-center text-xs font-bold tabular-nums ${badgeTone(entry.status)}`}>
                {entry.status}
              </span>
              <span className="min-w-0 flex-1 truncate font-mono text-xs text-ink">
                {entry.method} {entry.path}
              </span>
              {entry.note ? <span className="shrink-0 text-xs text-muted">{entry.note}</span> : null}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function badgeTone(status: number): string {
  if (status >= 500) return "bg-danger-soft text-danger";
  if (status >= 400) return "bg-brand-soft text-brand-strong";
  return "bg-success/10 text-success";
}
