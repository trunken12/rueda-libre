# Ficha de decisión: técnicas de desarrollo del mercado (CE1.2, sesión 11)

## 1. Opciones comparadas

| Criterio                 | CSS propio                   | Bootstrap                                              | Tailwind CSS                         |
| ------------------------ | ---------------------------- | ------------------------------------------------------ | ------------------------------------ |
| Rapidez para empezar     | Media                        | Alta                                                   | Media                                |
| Control total del diseño | Alto                         | Medio-Alto                                             | Alto                                 |
| Peso de la página        | Reducido si está optimizado  | Depende de los componentes utilizados                  | Reducido si se compila correctamente |
| Facilidad de aprender    | Alta para estilos básicos    | Alta con conocimientos de CSS                          | Media                                |
| Facilidad de mantener    | Alta si está bien organizado | Alta si se siguen sus convenciones                     | Alta si se siguen sus convenciones   |
| Accesibilidad de serie   | Se implementa manualmente    | Algunos componentes incorporan ayudas de accesibilidad | Depende de la implementación         |

## 2. Qué hemos elegido para Rueda Libre y por qué

Hemos elegido HTML5 semántico y CSS propio porque permiten desarrollar una web ligera, adaptable y sin dependencias de frameworks.

Esta elección nos permite controlar completamente el diseño y comprender el funcionamiento de la cascada, la especificidad, el modelo de caja, Flexbox y CSS Grid.

Hemos aplicado una estrategia mobile-first, utilizando variables CSS, consultas de medios y componentes reutilizables.

Además, hemos organizado el código en bloques comentados y evitado el uso de declaraciones `!important`, facilitando su mantenimiento.

## 3. Cuándo elegiríamos otra opción

### Bootstrap

Lo utilizaríamos en un proyecto empresarial que necesitara desarrollarse rápidamente y requiriera componentes predefinidos, como menús, formularios, ventanas modales y paneles de administración.

### Tailwind CSS

Lo utilizaríamos en una aplicación web con numerosos componentes personalizados y reutilizables, donde fuera necesario mantener un sistema de diseño coherente mediante clases de utilidad.

## 4. HTML semántico y XHTML

Utilizamos HTML5 semántico porque es el estándar actual para desarrollar páginas web modernas y permite representar correctamente la estructura y el significado del contenido.

A diferencia de XHTML, HTML5 no exige seguir las reglas estrictas de sintaxis XML y facilita la incorporación de formularios, vídeo y elementos semánticos nativos.
