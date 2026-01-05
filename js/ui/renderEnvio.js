function safe(v) {
  return (v === null || v === undefined || v === "") ? "—" : String(v);
}

export function renderEnvio(envioJson) {
  const e = envioJson;

  return `
    <div class="kv">
      <div class="k">Guía</div>              <div class="v">${safe(e.numeroGuia)}</div>
      <div class="k">Estatus</div>           <div class="v"><span class="pill">${safe(e.estatusActual)}</span></div>
      <div class="k">Cliente</div>           <div class="v">${safe(e.nombreCliente)} ${safe(e.apellidoPaternoCliente)}</div>
      <div class="k">Destinatario</div>      <div class="v">${safe(e.nombreDestinatario)} ${safe(e.apellidoPaternoDestinatario)}</div>
      <div class="k">Sucursal</div>          <div class="v">${safe(e.codigoSucursal)}</div>
      <div class="k">Conductor</div>         <div class="v">${safe(e.numeroPersonalConductor)}</div>
      <div class="k">Creado por</div>        <div class="v">${safe(e.numeroPersonalColaborador)}</div>
      <div class="k">Costo total</div>       <div class="v">$ ${safe(e.costoTotal)}</div>
      <div class="k">ID Envío</div>          <div class="v">${safe(e.idEnvio)}</div>
    </div>
  `;
}
