export class Envio {
  constructor(json) {
    this.idEnvio = json.idEnvio;
    this.numeroGuia = json.numeroGuia;

    this.nombreCliente = json.nombreCliente;
    this.apellidoPaternoCliente = json.apellidoPaternoCliente;

    this.nombreDestinatario = json.nombreDestinatario;
    this.apellidoPaternoDestinatario = json.apellidoPaternoDestinatario;

    this.codigoSucursal = json.codigoSucursal;

    this.estatusActual = json.estatusActual;
    this.idEstatusActual = json.idEstatusActual;

    this.costoTotal = json.costoTotal;

    this.numeroPersonalConductor = json.numeroPersonalConductor;
    this.numeroPersonalColaborador = json.numeroPersonalColaborador;
  }
}
