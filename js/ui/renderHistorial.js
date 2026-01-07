function safe(v) {
  return (v === null || v === undefined || v === "") ? "—" : String(v);
}

function formatearFechaISO(iso) {
  try {
    const d = new Date(iso);
    return d.toLocaleString("es-MX", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    });
  } catch {
    return safe(iso);
  }
}

export function renderHistorial(lista) {
  if (!lista || lista.length === 0) {
    return `<p class="muted">No hay historial registrado para este envío.</p>`;
  }

  const cards = lista.map(h => {
    const colaborador = `${safe(h.nombreColaborador)} ${safe(h.apellidoPaternoColaborador)}`.trim();

    return `
      <div class="timeline-card">
        <div class="timeline-header">
          <span class="timeline-status">${safe(h.nombreEstatus)}</span>
          <span class="timeline-date">${formatearFechaISO(h.fechaCambio)}</span>
        </div>

        <div class="timeline-body">
          ${safe(h.comentario)}
        </div>

        <div class="timeline-footer">
          Actualizado por <span class="timeline-badge">${colaborador || "—"}</span>
        </div>
      </div>
    `;
  }).join("");

  return `<div class="timeline">${cards}</div>`;
}
