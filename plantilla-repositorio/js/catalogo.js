function quitarAcentos(texto) {
  return String(texto).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function ordenar(lista, campo = "precioDia", direccion = "asc") {
  if (!Array.isArray(lista)) throw new RangeError("lista debe ser una lista.");
  const copia = [...lista];
  const multiplicador = direccion === "desc" ? -1 : 1;
  return copia.sort((a, b) => {
    const valorA = a[campo];
    const valorB = b[campo];
    if (typeof valorA === "string" && typeof valorB === "string") {
      return valorA.localeCompare(valorB, "es") * multiplicador;
    }
    return (valorA - valorB) * multiplicador;
  });
}

function buscar(lista, texto) {
  if (!Array.isArray(lista)) throw new RangeError("lista debe ser una lista.");
  const busqueda = quitarAcentos(texto);
  if (!busqueda) return [...lista];
  return lista.filter((bici) =>
    quitarAcentos(`${bici.nombre ?? ""} ${bici.tipo ?? ""}`).includes(busqueda)
  );
}

function paginar(lista, pagina = 1, porPagina = 5) {
  if (!Array.isArray(lista)) throw new RangeError("lista debe ser una lista.");
  if (!Number.isInteger(pagina) || pagina < 1) throw new RangeError("pagina debe ser mayor o igual que 1.");
  if (!Number.isInteger(porPagina) || porPagina < 1) throw new RangeError("porPagina debe ser mayor o igual que 1.");
  const inicio = (pagina - 1) * porPagina;
  return lista.slice(inicio, inicio + porPagina);
}

function parseSeguro(texto) {
  try {
    return JSON.parse(texto);
  } catch (_error) {
    return null;
  }
}

function cargarBicis(texto) {
  const datos = parseSeguro(texto);
  if (!Array.isArray(datos)) return null;

  const validos = datos.every((bici) =>
    bici &&
    Number.isInteger(bici.id) &&
    typeof bici.nombre === "string" &&
    typeof bici.tipo === "string" &&
    Number.isFinite(bici.precioDia) &&
    typeof bici.disponible === "boolean"
  );
  return validos ? datos.map((bici) => ({ ...bici })) : null;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { quitarAcentos, ordenar, buscar, paginar, parseSeguro, cargarBicis };
}
