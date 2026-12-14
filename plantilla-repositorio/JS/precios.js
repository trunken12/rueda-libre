const TARIFA_BASE = 25;
const IVA = 0.21;

function redondear(numero){
    return Math.round(numero * 100)/100;
}

function precioFinal(precio){
    const precioConIva = precio * (1 + IVA);
    return redondear(precioConIva);
}

function formatoEuro(precio){
    return new Intl.NumberFormat("es-ES",{
        style: "currency",
        currency: "EUR"
    }).format(precio);
}