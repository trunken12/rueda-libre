# Modelo de datos

## Bicicleta

Archivo: `data/bicis.json`.

| Campo | Tipo | Descripcion |
| --- | --- | --- |
| id | number | Identificador unico |
| nombre | string | Nombre visible |
| tipo | string | urbana, montana o plegable |
| precioDia | number | Precio base por dia |
| disponible | boolean | Si puede reservarse |

```json
{
  "id": 1,
  "nombre": "Urbana City",
  "tipo": "urbana",
  "precioDia": 25,
  "disponible": true
}
```

## Reserva

`crearReserva` recibe y devuelve objetos independientes. Las fechas se representan en formato ISO 8601.

| Campo | Tipo | Descripcion |
| --- | --- | --- |
| id | string | Identificador de la reserva |
| cliente | string | Nombre del cliente |
| bicis | string[] o number[] | Identificadores de bicicletas |
| inicio | string ISO | Inicio del alquiler |
| fin | string ISO | Fin del alquiler |
| estado | string | pendiente, confirmada, cancelada o finalizada |

```json
{
  "id": "RES-2026-001",
  "cliente": "Ana Garcia",
  "bicis": [1, 7],
  "inicio": "2026-07-10T10:00:00.000Z",
  "fin": "2026-07-12T18:00:00.000Z",
  "estado": "confirmada"
}
```

`exportarReservas(reservas)` serializa una lista mediante JSON y normaliza las fechas a ISO.
`importarReservas(texto)` valida el JSON y devuelve nuevas reservas validadas.
