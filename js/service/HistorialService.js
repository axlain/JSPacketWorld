import { API_BASE } from "../config/api.js";

export async function consultarHistorialPorEnvio(idEnvio) {
  const url = `${API_BASE}/historial-envio/consultar-por-envio/${encodeURIComponent(idEnvio)}`;
  const res = await fetch(url);

  const text = await res.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch (_) {}

  if (!res.ok) {
    const msg = (data && data.mensaje) ? data.mensaje : `Error HTTP ${res.status}`;
    throw new Error(msg);
  }

  // debe ser un arreglo ([])
  return Array.isArray(data) ? data : [];
}
