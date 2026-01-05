import { POLL_MS } from "./config/api.js";
import { consultarEnvioPorGuia } from "./service/EnvioService.js";
import { renderEnvio } from "./ui/renderEnvio.js";
import { $, setMsg } from "./util/dom.js";

let polling = false;
let timer = null;
let lastGuia = "";
let lastSnapshot = "";

function stopPolling() {
  if (timer) clearInterval(timer);
  timer = null;
  polling = false;
  const btn = $("btnToggleRT");
  if (btn) btn.textContent = "Tiempo real: OFF";
}

function startPolling() {
  if (!lastGuia) return;
  polling = true;
  $("btnToggleRT").textContent = "Tiempo real: ON";
  timer = setInterval(() => buscar(lastGuia, true), POLL_MS);
}

async function buscar(guia, silent = false) {
  if (!guia) {
    setMsg("Ingresa un número de guía.", "err");
    return;
  }

  if (!silent) setMsg("Buscando...", "");
  try {
    const envio = await consultarEnvioPorGuia(guia);

    if (!envio) {
      $("panelEnvio").style.display = "none";
      setMsg("No se encontró un envío con esa guía.", "err");
      return;
    }

    const snap = JSON.stringify(envio);
    if (snap !== lastSnapshot) {
      lastSnapshot = snap;
      $("envioBox").innerHTML = renderEnvio(envio);
      $("panelEnvio").style.display = "block";
      if (!silent) setMsg("Envío encontrado.", "ok");
    } else {
      if (!silent) setMsg("Sin cambios.", "ok");
    }
  } catch (e) {
    $("panelEnvio").style.display = "none";
    setMsg(e.message || "Error al consultar.", "err");
  }
}

// LISTENERS (con ids correctos)
$("btnBuscar").addEventListener("click", () => {
  const guia = $("tfGuia").value.trim();
  lastGuia = guia;
  lastSnapshot = "";
  buscar(guia, false);

  if (polling) {
    stopPolling();
    startPolling();
  }
});

$("btnToggleRT").addEventListener("click", () => {
  const guia = $("tfGuia").value.trim();
  lastGuia = guia;

  if (!polling) {
    if (!lastGuia) {
      setMsg("Primero escribe una guía y presiona Buscar.", "err");
      return;
    }
    startPolling();
    setMsg(`Tiempo real activado (cada ${POLL_MS / 1000}s).`, "ok");
  } else {
    stopPolling();
    setMsg("Tiempo real desactivado.", "ok");
  }
});

$("tfGuia").addEventListener("keydown", (ev) => {
  if (ev.key === "Enter") $("btnBuscar").click();
});

window.addEventListener("beforeunload", stopPolling);
