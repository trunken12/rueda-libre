const ESTADOS_RESERVA = Object.freeze(["pendiente", "confirmada", "cancelada", "finalizada"]);

function esIsoValida(fecha) {
  return typeof fecha === "string" && !Number.isNaN(Date.parse(fecha));
}

function crearReserva(datos) {
  if (!datos || typeof datos !== "object" || Array.isArray(datos)) {
    throw new RangeError("Los datos de reserva no son validos.");
  }
  if (typeof datos.id !== "string" || datos.id.trim() === "") {
    throw new RangeError("id debe ser un texto no vacio.");
  }
  if (typeof datos.cliente !== "string" || datos.cliente.trim() === "") {
    throw new RangeError("cliente debe ser un texto no vacio.");
  }
  if (!Array.isArray(datos.bicis) || datos.bicis.length === 0) {
    throw new RangeError("bicis debe contener al menos una bicicleta.");
  }
  if (!datos.bicis.every((bici) => typeof bici === "string" || Number.isInteger(bici))) {
    throw new RangeError("Los identificadores de bicis no son validos.");
  }
  if (!esIsoValida(datos.inicio) || !esIsoValida(datos.fin)) {
    throw new RangeError("inicio y fin deben ser fechas ISO validas.");
  }
  if (Date.parse(datos.fin) < Date.parse(datos.inicio)) {
    throw new RangeError("fin no puede ser anterior a inicio.");
  }
  if (!ESTADOS_RESERVA.includes(datos.estado)) {
    throw new RangeError("estado debe ser pendiente, confirmada, cancelada o finalizada.");
  }

  return {
    id: datos.id,
    cliente: datos.cliente,
    bicis: [...datos.bicis],
    inicio: datos.inicio,
    fin: datos.fin,
    estado: datos.estado
  };
}

function exportarReservas(reservas) {
  if (!Array.isArray(reservas)) throw new RangeError("reservas debe ser una lista.");
  return JSON.stringify(reservas.map((reserva) => {
    const copia = crearReserva(reserva);
    return {
      ...copia,
      inicio: new Date(copia.inicio).toISOString(),
      fin: new Date(copia.fin).toISOString()
    };
  }));
}

function importarReservas(texto) {
  if (typeof texto !== "string") throw new RangeError("El texto JSON no es valido.");
  let datos;
  try {
    datos = JSON.parse(texto);
  } catch (_error) {
    throw new RangeError("El texto JSON no es valido.");
  }
  if (!Array.isArray(datos)) throw new RangeError("El JSON debe contener una lista de reservas.");
  return datos.map((reserva) => crearReserva(reserva));
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { ESTADOS_RESERVA, esIsoValida, crearReserva, exportarReservas, importarReservas };
}
