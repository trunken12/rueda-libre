# Rueda Libre · Proyecto web en equipo

## ¿Qué es esto?

Sitio web estático de **Rueda Libre**, un negocio ficticio dedicado al alquiler de bicicletas eléctricas, la reparación de bicicletas, el mantenimiento y la organización de rutas guiadas en Getafe (Madrid).

Proyecto desarrollado en equipo durante el certificado profesional IFCD0210 — Desarrollo de aplicaciones con tecnologías web, dentro de la unidad formativa UF1841.

**Centro:** CMICE Getafe.

**Pregunta que resuelve la web:** ¿Cómo hacemos que cualquier persona, desde cualquier dispositivo, entienda los servicios de Rueda Libre y reserve una cita sin ayuda?

## Ver la web

- Publicación en GitHub Pages: pendiente.
- Repositorio: https://github.com/trunken12/rueda-libre

### Ejecución en local

1. Clonar el repositorio.
2. Abrir la carpeta `plantilla-repositorio` con Visual Studio Code.
3. Abrir el archivo `index.html`.
4. Ejecutar Live Server mediante la opción **Go Live**.

No es necesario instalar dependencias adicionales.

Las pruebas JavaScript se ejecutan con:

```bash
npm test
```

## Páginas

| Página               | Archivo          | Estado     |
| -------------------- | ---------------- | ---------- |
| Inicio               | `index.html`     | Completada |
| Servicios            | `servicios.html` | Completada |
| Tarifas              | `tarifas.html`   | Completada |
| Reservas             | `reservas.html`  | Completada |
| Sede y contacto      | `contacto.html`  | Completada |
| Preguntas frecuentes | `preguntas.html` | Completada |

## Estructura de carpetas

```text
plantilla-repositorio/
├── index.html
├── servicios.html
├── tarifas.html
├── reservas.html
├── contacto.html
├── preguntas.html
├── css/
│   └── estilos.css
├── Imagenes/
├── video/
├── docs/
│   ├── decisiones-tecnicas.md
│   ├── glosario-del-equipo.md
│   ├── guia-de-estilo.md
│   ├── informe-auditoria.md
│   ├── mapa-del-sitio.md
│   ├── roles-y-reglas-del-equipo.md
│   └── retrospectivas/
├── tablero/
├── DEFINICION_DE_HECHO.md
└── README.md
```

## Tecnologías

- HTML5 semántico.
- CSS3.
- JavaScript básico.
- Flexbox.
- CSS Grid.
- Responsive Design.
- Git y GitHub.
- GitHub Desktop.
- Visual Studio Code.
- Live Server.
- GitHub Pages (publicación prevista).

El proyecto se ha desarrollado sin frameworks ni dependencias externas de desarrollo.

## Funcionalidades

- Navegación entre las seis páginas.
- Información sobre servicios y modelos de bicicletas.
- Tablas de precios y horarios.
- Formulario de reservas con validación de campos.
- Selección dinámica del modelo de bicicleta.
- Fecha mínima de reserva actualizada automáticamente.
- Información de contacto y mapa integrado.
- Vídeo de presentación con subtítulos.
- Preguntas frecuentes desplegables.

El formulario de reservas es una demostración educativa. No dispone de backend ni realiza reservas reales.

## Diseño adaptable

Se ha aplicado una estrategia **mobile-first**, desarrollando primero los estilos para dispositivos móviles y ampliándolos mediante consultas de medios.

| Dispositivo | Ancho de pantalla | Columnas de tarjetas |
| ----------- | ----------------- | -------------------- |
| Móvil       | Menos de 600 px   | 1                    |
| Tablet      | Desde 600 px      | 2                    |
| Ordenador   | Desde 900 px      | 3                    |

Se utiliza CSS Grid para la estructura general y las cuadrículas de contenido, y Flexbox para la navegación, los botones y la organización interna de los componentes.

Las imágenes, las tablas, el vídeo, el formulario y el mapa se adaptan al espacio disponible.

## Accesibilidad

Durante el desarrollo se han aplicado las siguientes buenas prácticas:

- Uso de etiquetas HTML semánticas.
- Jerarquía correcta de encabezados.
- Textos alternativos en las imágenes.
- Etiquetas asociadas a los campos del formulario.
- Navegación mediante teclado.
- Indicador de foco visible.
- Enlace para saltar al contenido principal.
- Identificación de la página activa mediante `aria-current`.
- Encabezados y descripciones en las tablas.
- Subtítulos en el vídeo.
- Colores seleccionados para favorecer el contraste.
- Respeto a las preferencias de movimiento reducido.
- Versión optimizada para imprimir.

## Mejoras implementadas

Durante el último sprint se han realizado las siguientes mejoras:

- Unificación de la cabecera y la navegación.
- Corrección de rutas relativas.
- Organización y limpieza del código HTML.
- Incorporación de variables CSS.
- Implementación de Flexbox y CSS Grid.
- Uso de áreas de Grid con nombre.
- Adaptación a móviles, tablets y ordenadores.
- Mejora de los formularios y las tablas.
- Incorporación de estados de interacción.
- Eliminación de las declaraciones `!important`.
- Organización del CSS en bloques comentados.
- Incorporación de estilos de impresión mediante `@media print`.

## Validación y pruebas de calidad

| Herramienta              | Resultado                      |
| ------------------------ | ------------------------------ |
| Validador HTML del W3C   | 0 errores                      |
| Validador CSS del W3C    | 0 errores                      |
| Lighthouse               | 100/100 en la prueba realizada |
| axe DevTools             | 0 errores detectados           |
| Navegación entre páginas | Correcta                       |
| Formulario de reservas   | Correcto                       |
| Diseño adaptable         | Correcto                       |
| Recursos multimedia      | Correcto                       |
| Pruebas funcionales      | Superadas                      |

Los resultados corresponden a las comprobaciones realizadas durante el desarrollo. Las herramientas automáticas se complementan con pruebas manuales de funcionamiento y accesibilidad.

Consultar el documento `docs/informe-auditoria.md` para ampliar los resultados de las pruebas.

## Equipo

Proyecto desarrollado en equipo por tres integrantes del certificado profesional IFCD0210 del CMICE Getafe.

| Integrante | Perfil de GitHub                                                         |
| ---------- | ------------------------------------------------------------------------ |
| David      | [@davidbustamante142-cloud](https://github.com/davidbustamante142-cloud) |
| Cindy      | [@07cin](https://github.com/07cin)                                       |
| Henryk     | [@trunken12](https://github.com/trunken12)                               |

### Organización del equipo

Los roles establecidos para el desarrollo del proyecto son:

- Facilitador.
- Responsable de calidad.
- Responsable de repositorio.

Los roles son rotativos durante los diferentes sprints.

Para más información, consultar [Roles y reglas del equipo](docs/roles-y-reglas-del-equipo.md).

## Cómo colaboramos

El equipo utiliza Git y GitHub para gestionar las distintas versiones del proyecto.

### Ramas

| Rama                | Finalidad                           |
| ------------------- | ----------------------------------- |
| `main`              | Versión principal del proyecto      |
| `trabajo/plantilla` | Desarrollo e integración de mejoras |
| `css-cindy`         | Desarrollo y mejoras de CSS         |

### Metodología de trabajo

1. Organizar las tareas del proyecto.
2. Trabajar en ramas independientes.
3. Realizar commits con mensajes descriptivos.
4. Integrar y revisar los cambios del equipo.
5. Validar el código antes de incorporarlo a la rama principal.
6. Aplicar los criterios establecidos en `DEFINICION_DE_HECHO.md`.

Las reglas del equipo contemplan la revisión mediante pull requests antes de integrar los cambios.

## Créditos y licencias

- Textos, tarifas, imágenes y recursos proporcionados: material educativo del curso UF1841.
- Mapa integrado: Google Maps.
- Desarrollo y mejoras: integrantes del equipo.

Rueda Libre es un negocio ficticio creado exclusivamente con fines educativos.

## Tabla de tarifas

Las tarifas validadas con el cliente son las siguientes:

| Tipo | 1-2 dias | 3-6 dias | 7 o mas dias |
| --- | ---: | ---: | ---: |
| Urbana | 25 EUR/dia | 22.50 EUR/dia | 20 EUR/dia |
| Montana | 38 EUR/dia | 34.20 EUR/dia | 30.40 EUR/dia |
| Plegable | 20 EUR/dia | 18 EUR/dia | 16 EUR/dia |

Extras por dia: casco 3 EUR, sillita 5 EUR y seguro 4 EUR.

**Validacion del cliente:** tarifas confirmadas por el responsable de Rueda Libre, David, en la revision del equipo del 11/12/2026.

## Implementaciones JavaScript

- Version de aplicacion mostrada en consola y pie de pagina.
- Precios con redondeo, IVA al 21 % y formato europeo.
- Presupuestos por tramos de duracion y suplementos del 10 % por dia de fin de semana.
- Validacion de entradas con errores `RangeError`.
- Descuentos por duracion, socio y temporada aplicados en orden.
- Catalogo de ocho bicicletas con ordenacion, busqueda sin distinguir acentos y paginacion.
- Conversion de catalogo a JSON y carga segura mediante `parseSeguro`.
- Creacion de reservas sin modificar los datos originales.
- Exportacion e importacion de reservas con fechas ISO.
- Pruebas con el patron `check(descripcion, condicion)` para precios, presupuestos y catalogo.

## Estado del proyecto

- Desarrollo HTML y CSS completado.
- Validación del código completada.
- Pruebas funcionales realizadas.
- Auditoría automática realizada.
- Documentación y publicación final pendientes de cierre.

---

Proyecto educativo · CMICE Getafe · Curso 2026-2027.
