const APP_VERSION = "1.0.0";

console.log(`Rueda Libre · v${APP_VERSION}`);

const precioBici = typeof precioFinal === "function"
  ? precioFinal(TARIFA_BASE)
  : 30.25;

const elementoBici = document.getElementById("bici");
if (elementoBici) {
  elementoBici.textContent = typeof formatoEuro === "function"
    ? formatoEuro(precioBici)
    : "30,25 €";
}

const footer = document.querySelector("footer");
if (footer) {
  const version = document.createElement("p");
  version.id = "app-version";
  version.textContent = `Rueda Libre v${APP_VERSION}`;
  footer.appendChild(version);
}