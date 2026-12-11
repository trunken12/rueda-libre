const assert = require("node:assert");
const { calcularPresupuesto } = require("../js/precios.js");

let pasadas = 0;
function check(descripcion, condicion) {
  assert.ok(condicion, descripcion);
  pasadas += 1;
  console.log(`OK - ${descripcion}`);
}

check("un dia urbana cuesta 25", calcularPresupuesto({ dias: 1, tipo: "urbana" }) === 25);
check("dos dias usan el tramo inicial", calcularPresupuesto({ dias: 2, tipo: "urbana" }) === 50);
check("tres dias aplican el tramo medio", calcularPresupuesto({ dias: 3, tipo: "urbana" }) === 60.75);
check("seis dias aplican el tramo medio", calcularPresupuesto({ dias: 6, tipo: "urbana" }) === 121.5);
check("siete dias aplican el tramo largo", calcularPresupuesto({ dias: 7, tipo: "urbana" }) === 119);
check("un fin de semana suma 10 por ciento", calcularPresupuesto({ dias: 2, tipo: "urbana", diasFinSemana: 1 }) === 55);
check("dos fines de semana suman 20 por ciento", calcularPresupuesto({ dias: 2, tipo: "urbana", diasFinSemana: 2 }) === 60);

let errorDias = null;
try { calcularPresupuesto({ dias: 0, tipo: "urbana" }); } catch (error) { errorDias = error; }
check("dias invalidos lanzan RangeError", errorDias instanceof RangeError);

let errorTipo = null;
try { calcularPresupuesto({ dias: 1, tipo: "carretera" }); } catch (error) { errorTipo = error; }
check("tipos invalidos lanzan RangeError", errorTipo instanceof RangeError);

let errorFines = null;
try { calcularPresupuesto({ dias: 2, tipo: "urbana", diasFinSemana: 1.5 }); } catch (error) { errorFines = error; }
check("dias de fin de semana invalidos lanzan RangeError", errorFines instanceof RangeError);

console.log(`${pasadas} comprobaciones superadas`);
