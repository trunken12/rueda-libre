const assert = require("node:assert");
const {
  redondear,
  precioFinal,
  formatoEuro,
  calcularPresupuesto,
  TARIFA_BASE,
  IVA
} = require("../js/precios.js");

let pasadas = 0;
function check(descripcion, condicion) {
  assert.ok(condicion, descripcion);
  pasadas += 1;
  console.log(`OK - ${descripcion}`);
}

check("TARIFA_BASE vale 25", TARIFA_BASE === 25);
check("IVA vale 21 por ciento", IVA === 0.21);
check("redondear usa dos decimales", redondear(12.345) === 12.35);
check("precioFinal aplica IVA", precioFinal(25) === 30.25);
check("formatoEuro usa euros en formato español", formatoEuro(30.25).includes("30") && formatoEuro(30.25).includes("€"));

let errorPrecio = null;
try { precioFinal(-1); } catch (error) { errorPrecio = error; }
check("precioFinal rechaza precios negativos", errorPrecio instanceof RangeError);

console.log(`${pasadas} comprobaciones superadas`);
