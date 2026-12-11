function porDuracion(dias) {
  if (!Number.isInteger(dias) || dias < 1) {
    throw new RangeError("dias debe ser un entero mayor o igual que 1.");
  }
  if (dias >= 7) return 0.15;
  if (dias >= 3) return 0.10;
  return 0;
}

function porSocio(esSocio) {
  return esSocio === true ? 0.10 : 0;
}

function porTemporada(temporada) {
  if (temporada === true || temporada === "alta") return 0.05;
  if (typeof temporada === "string") {
    const partes = temporada.match(/(\d{4})-(\d{2})-(\d{2})/);
    if (partes) {
      const mes = Number(partes[2]);
      if (mes === 7 || mes === 8) return 0.05;
    }
  }
  if (temporada instanceof Date && !Number.isNaN(temporada.getTime())) {
    const mes = temporada.getMonth() + 1;
    if (mes === 7 || mes === 8) return 0.05;
  }
  return 0;
}

function descuentoTotal(precio, { dias, socio = false, temporada = null } = {}) {
  if (!Number.isFinite(precio) || precio < 0) {
    throw new RangeError("El precio debe ser un numero finito mayor o igual que cero.");
  }
  let resultado = precio;
  resultado *= 1 - porDuracion(dias);
  resultado *= 1 - porSocio(socio);
  resultado *= 1 - porTemporada(temporada);
  return Math.round((resultado + Number.EPSILON) * 100) / 100;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { porDuracion, porSocio, porTemporada, descuentoTotal };
}
