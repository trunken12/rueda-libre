const TARIFA_BASE = 25;
const IVA = 0.21;

const TARIFAS_POR_TIPO = Object.freeze({
  urbana: 25,
  montana: 38,
  plegable: 20
});

const EXTRAS_POR_DIA = Object.freeze({
  casco: 3,
  sillita: 5,
  seguro: 4
});

function redondear(precio) {
  return Math.round((Number(precio) + Number.EPSILON) * 100) / 100;
}

function precioFinal(precio) {
  if (!Number.isFinite(precio) || precio < 0) {
    throw new RangeError("El precio debe ser un numero finito mayor o igual que cero.");
  }
  return redondear(precio * (1 + IVA));
}

function formatoEuro(precio) {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR"
  }).format(precio);
}

function contarDiasFinDeSemana(dias, datos) {
  if (datos.diasFinSemana !== undefined && datos.diasFinSemana !== null) {
    if (!Number.isInteger(datos.diasFinSemana) || datos.diasFinSemana < 0 || datos.diasFinSemana > dias) {
      throw new RangeError("diasFinSemana debe ser un entero entre cero y el numero de dias.");
    }
    return datos.diasFinSemana;
  }

  if (datos.finDeSemana !== undefined && datos.finDeSemana !== null) {
    if (!Number.isInteger(datos.finDeSemana) || datos.finDeSemana < 0 || datos.finDeSemana > dias) {
      throw new RangeError("finDeSemana debe ser un entero entre cero y el numero de dias.");
    }
    return datos.finDeSemana;
  }

  if (Array.isArray(datos.extras)) {
    const cantidad = datos.extras.filter((extra) =>
      ["findesemana", "finsemana", "finde", "weekend", "fin-de-semana", "fin_semana"].includes(String(extra).toLowerCase())
    ).length;
    if (cantidad > 0) return Math.min(cantidad, dias);
  }
  return 0;
}

if (typeof module !== "undefined" && module.exports) {
  try {
    const descuentos = require("./descuentos.js");
    globalThis.descuentoTotal = descuentos.descuentoTotal;
  } catch (_error) {
    // Las reglas se cargan desde el navegador antes de este archivo.
  }
}

function calcularPresupuesto({ dias, tipo, extras = [], diasFinSemana, finDeSemana, socio = false, temporada = null } = {}) {
  if (!Number.isInteger(dias) || dias < 1) {
    throw new RangeError("dias debe ser un entero mayor o igual que 1.");
  }
  if (typeof tipo !== "string" || !Object.prototype.hasOwnProperty.call(TARIFAS_POR_TIPO, tipo)) {
    throw new RangeError("tipo debe ser urbana, montana o plegable.");
  }
  if (!Array.isArray(extras)) {
    throw new RangeError("extras debe ser una lista.");
  }

  const extrasDescuento = extras.filter((extra) =>
    typeof extra === "string" && EXTRAS_POR_DIA[extra.toLowerCase()] !== undefined
  );
  const datosExtras = extras.map((extra) => String(extra).toLowerCase());
  for (const extra of datosExtras) {
    if (!EXTRAS_POR_DIA[extra] && !["findesemana", "finsemana", "finde", "weekend", "fin-de-semana", "fin_semana"].includes(extra)) {
      throw new RangeError(`Extra desconocido: ${extra}.`);
    }
  }

  let factorTramo = 1;
  if (dias >= 7) factorTramo = 0.8;
  else if (dias >= 3) factorTramo = 0.9;

  const baseDiaria = TARIFAS_POR_TIPO[tipo];
  const extrasDiarios = extrasDescuento.reduce(
    (total, extra) => total + EXTRAS_POR_DIA[extra.toLowerCase()],
    0
  );
  let subtotal = (baseDiaria * factorTramo + extrasDiarios) * dias;

  const finesDeSemana = contarDiasFinDeSemana(dias, { diasFinSemana, finDeSemana, extras });
  subtotal += baseDiaria * factorTramo * finesDeSemana * 0.1;

  if (typeof globalThis.descuentoTotal === "function") {
    subtotal = globalThis.descuentoTotal(subtotal, {
      dias,
      socio,
      temporada
    });
  }

  return redondear(subtotal);
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    TARIFA_BASE,
    IVA,
    TARIFAS_POR_TIPO,
    EXTRAS_POR_DIA,
    redondear,
    precioFinal,
    formatoEuro,
    calcularPresupuesto
  };
}


////////////////////////////////////////////////////////////////////////////////////////
if (typeof document !== "undefined") {
  const celdas = document.querySelectorAll('table tbody td');

  celdas.forEach((td) => {
    // 1. Limpiar formato (ej. "12,50 €" -> 12.50) y convertir a número
    const textoLimpio = td.textContent.replace(/[^\d,.-]/g, '').replace(',', '.');
    const precio = Number(textoLimpio);

    // 2. Comprobar que es un número válido y no una celda vacía o de texto
    if (!Number.isNaN(precio) && textoLimpio.trim() !== '') {
      // 3. Modificar el precio (ejemplo: sumar 21% de IVA)
      const precioModificado = precio * 1.21;

      // 4. Formatear de nuevo y escribir en el td
      td.textContent = `${precioModificado.toFixed(2).replace('.', ',')} €`;
    }
  });
}
//clase padre de biciclatas
class Bici {
  constructor(id, precioDia, precioHora, precioFinDeSemana) {
    this.id = id;
    this.precioHora = precioHora;
    this.precioFinDeSemana = precioFinDeSemana;
    this.precioDia = precioDia;
  }
  //clase hija de bicicletas
  coste(dias) {
    return this.precioDia * dias;
  }
}
//clase heredada
class BiciUrbana extends Bici {
  constructor(id, precioDia, precioHora, precioFinDeSemana) {
    super(id, precioDia, precioHora, precioFinDeSemana);
  }
}
class BiciMontaña extends Bici {
  constructor(id, precioDia, precioHora, precioFinDeSemana) {
    super(id, precioDia, precioHora, precioFinDeSemana);
  }
}
class BiciPlegable extends Bici {
  constructor(id, precioDia, precioHora, precioFinDeSemana) {
    super(id, precioDia, precioHora, precioFinDeSemana);
  }

  
}
const flota = [new Bici(1, 10), new BiciUrbana(2, 30.25, 	7.26, 	54.45 )];
for (const bici of flota) {
  console.log(bici.id, bici.coste(2));
}