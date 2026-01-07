import { consultarEnvioPorGuia } from "./service/EnvioService.js";
import { consultarHistorialPorEnvio } from "./service/HistorialService.js";
import { renderEnvio } from "./ui/renderEnvio.js";
import { renderHistorial } from "./ui/renderHistorial.js";
import { $, setMsg } from "./util/dom.js";

let envioActual = null;

function abrirModal() {
  const modal = $("modalHistorial");
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function cerrarModal() {
  const modal = $("modalHistorial");
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

async function buscarEnvio() {
  const guia = $("tfGuia").value.trim();
  if (!guia) {
    setMsg("Ingresa un número de guía.", "err");
    return;
  }

  setMsg("Buscando...", "");
  $("btnSeguimiento").disabled = true;

  try {
    const envio = await consultarEnvioPorGuia(guia);

    if (!envio) {
      envioActual = null;
      $("panelEnvio").style.display = "none";
      setMsg("No se encontró un envío con esa guía.", "err");
      return;
    }

    envioActual = envio;
    $("envioBox").innerHTML = renderEnvio(envio);
    $("panelEnvio").style.display = "block";
    $("btnSeguimiento").disabled = false;

    setMsg("Envío encontrado. Puedes dar seguimiento al envío.", "ok");
  } catch (e) {
    envioActual = null;
    $("panelEnvio").style.display = "none";
    setMsg(e.message || "Error al consultar.", "err");
  }
}

async function verSeguimiento() {
  if (!envioActual || !envioActual.idEnvio) {
    setMsg("Primero busca un envío válido.", "err");
    return;
  }

  $("historialBox").innerHTML = `<p class="muted">Cargando historial...</p>`;
  abrirModal();

  try {
    const historial = await consultarHistorialPorEnvio(envioActual.idEnvio);
    $("historialBox").innerHTML = renderHistorial(historial);
  } catch (e) {
    $("historialBox").innerHTML = `<p class="msg err">${e.message || "Error al cargar historial."}</p>`;
  }
}

// Eventos principales
$("btnBuscar").addEventListener("click", buscarEnvio);
$("btnSeguimiento").addEventListener("click", verSeguimiento);

$("tfGuia").addEventListener("keydown", (ev) => {
  if (ev.key === "Enter") $("btnBuscar").click();
});

// Cerrar modal
$("btnCerrarModal").addEventListener("click", cerrarModal);
$("modalBackdrop").addEventListener("click", cerrarModal);

window.addEventListener("keydown", (ev) => {
  if (ev.key === "Escape") cerrarModal();
});
