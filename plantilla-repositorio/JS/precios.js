const TARIFA_BASE = 25;
const IVA = 0.21;
const euro = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' });

function redondear(numero) {
  return Math.round((numero + Number.EPSILON) * 100) / 100;
}

function precioFinal() {
  return redondear(TARIFA_BASE * (1 + IVA));
}

function formatoEuro(numero) {
  return euro.format(numero);
}

document.getElementById('precio-bici').textContent = formatoEuro(precioFinal());


