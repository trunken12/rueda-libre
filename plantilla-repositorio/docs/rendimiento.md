# Medicion de rendimiento

## Metodo

Abrir `index.html` mediante Live Server, pulsar F12 y abrir la pestaña **Red**.
Seleccionar **Deshabilitar caché**, recargar la página y activar "Conservar registro".
Las medidas siguientes proceden de los archivos servidos localmente y deben sustituirse por los valores mostrados por Chrome para una red concreta.

## Recursos observados

| Recurso | Peticion | Tamano en disco |
| --- | ---: | ---: |
| index.html | 1 | 4.018 bytes |
| css/estilos.css | 1 | 17.916 bytes |
| js/descuentos.js | 1 | 1.397 bytes |
| js/precios.js | 1 | 3.715 bytes |
| js/main.js | 1 | 609 bytes |
| Imagenes/logo.png | 1 | 37.173 bytes |
| Imagenes/fav.png | 1 | 12.663 bytes |
| Imagenes/fachada-800.avif | 1 | 4.546 bytes |

Si el navegador no admite AVIF, cargará `fachada-800.webp` (7.962 bytes) o `fachada-800.jpg` (20.956 bytes) en su lugar.

**Total aproximado de peticiones:** 8 (HTML, CSS, 3 scripts y hasta 3 imágenes).

**Transferencia aproximada:** 82.037 bytes si se cargan todas las filas de la lista anterior. La imagen `logo.png` es la mayor.

## Tiempos

No se registra un tiempo universal válido: el resultado depende del navegador y del servidor local. En DevTools, ordenar por la columna **Tiempo** después de recargar. El recurso que suele tardar más en Live Server es el más pesado (`Imagenes/logo.png`), aunque debe confirmarse visualmente con la medición de red real y anotar su tiempo exacto.
