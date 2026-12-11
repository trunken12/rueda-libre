const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const { ordenar, buscar, paginar, cargarBicis } = require("../js/catalogo.js");

const bicis = JSON.parse(fs.readFileSync(path.join(__dirname, "../data/bicis.json"), "utf8"));

let pasadas = 0;
function check(descripcion, condicion) {
  assert.ok(condicion, descripcion);
  pasadas += 1;
  console.log(`OK - ${descripcion}`);
}

const asc = ordenar(bicis, "precioDia", "asc");
check("ordenar precio ascendente", asc[0].precioDia === 20);
const desc = ordenar(bicis, "precioDia", "desc");
check("ordenar precio descendente", desc[0].precioDia === 42);
check("ordenar no modifica la lista original", asc !== bicis);
check("buscar encuentra montana por texto", buscar(bicis, "Montana").length === 3);
check("buscar ignora acentos", buscar(bicis, "Montana Eléctrica").length === 1);
check("paginar devuelve tres elementos", paginar(bicis, 1, 3).length === 3);
check("paginar calcula la segunda pagina", paginar(bicis, 2, 3)[0].id === 4);
check("cargarBicis convierte JSON valido", cargarBicis(JSON.stringify(bicis)).length === 8);

console.log(`${pasadas} comprobaciones superadas`);
