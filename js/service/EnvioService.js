import { API_BASE } from "../config/api.js";

export async function consultarEnvioPorGuia(guia) {
  const url = `${API_BASE}/envio/consultar/${encodeURIComponent(guia)}`;
  const res = await fetch(url);

  const text = await res.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch (_) {}

  if (!res.ok) {
    const msg = (data && data.mensaje) ? data.mensaje : `Error HTTP ${res.status}`;
    throw new Error(msg);
  }

  // si tu backend retorna null cuando no encuentra
  return data;
}
