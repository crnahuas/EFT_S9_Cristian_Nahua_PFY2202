# Arquitectura y contratos

**Ubicación de archivos:** las rutas de código corresponden a la carpeta hermana `semana 9/`; la documentación auxiliar está en `semana 9 - material de apoyo/` y los resultados de pruebas y evidencias están dentro del proyecto. Los comandos `npm` se ejecutan desde el proyecto. Los informes se abren con `npm run informes` en `http://127.0.0.1:4188/evidencias/informe.html`.

## Una fuente para libros, usuarios y préstamos

`src/mocks/data.js` contiene 30 libros, 8 usuarios y 15 préstamos relacionados por identificadores. `src/mocks/library.js` deriva las copias prestadas desde préstamos sin devolución efectiva y calcula `availableCopies = totalCopies - borrowedCopies`. Las devoluciones históricas se conservan sin restar disponibilidad. El listado y GraphQL usan estas mismas funciones y datos, evitando cantidades distintas entre pantallas.

La fecha de corte es 2026-12-16. `borrowedAt` indica el préstamo, `dueAt` la devolución prevista y `returnedAt` la devolución efectiva o `null`. Un estado `overdue` corresponde a un préstamo sin devolver cuyo plazo venció antes de la fecha de corte. No se realizan mutaciones de negocio.

## REST y GraphQL

| Solicitud                         | Respuesta y uso                                                                                                                                                                  |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GET api/catalog`                 | Libros con título, autor, ISBN, género, descripción, portada, copias totales/prestadas/disponibles y prestatarios actuales; géneros y metadatos de colección. Inicio y catálogo. |
| `POST graphql`, `BookDetail($id)` | Libro y sus préstamos activos con usuario y fechas. Ficha del libro.                                                                                                             |
| `POST graphql`, `Readers`         | Personas con sus préstamos, libros y fechas. Comunidad.                                                                                                                          |
| `POST graphql`, `UserDetail($id)` | Una persona con préstamos activos e históricos y sus libros. Detalle de usuario.                                                                                                 |

El handler GraphQL ejecuta las operaciones con `graphql` contra un esquema construido con `buildSchema`. Valida campos y variables; no entrega un objeto fijo ignorando la consulta. Un libro o usuario inexistente devuelve `null`; los errores de operación se distinguen de una ausencia de recurso. GraphQL usa POST para consultas y no declara un tipo Mutation.

Los componentes obtienen sus datos mediante servicios y hooks. No importan los arrays de datos mock. `contracts/schemas.js` valida formatos, cantidades, fechas y relaciones, incluyendo sumas de copias y correspondencia del usuario y libro en cada préstamo. Los datos inválidos se convierten en errores de consulta. Los contratos se reutilizan en las pruebas de fixtures.

## Navegación y estado

`HashRouter` permite acceso directo y recargas en alojamiento estático. El menú ofrece Inicio, Catálogo, Comunidad y Cómo consultar. Los enlaces del libro al prestatario y del préstamo al libro completan el recorrido. Cada navegación actualiza el título, desplaza al inicio y lleva el foco al contenido. Hay enlace para saltar al contenido y menú móvil con `aria-expanded` y cierre mediante Escape.

React Redux conecta un store creado con Redux Toolkit a la aplicación. El slice mantiene género, búsqueda y disponibilidad; sus actualizaciones son inmutables. El género seleccionado desde Inicio se aplica al entrar en Catálogo. Los filtros permanecen al consultar libro y usuario y volver. No se guardan en localStorage ni se sincronizan entre pestañas; una recarga inicia los filtros originales.

`selectBookGroups` normaliza tildes y mayúsculas, filtra primero, conserva el orden editorial del mock y limita después a diez por género. La búsqueda considera título, autor e ISBN en todos los libros antes del límite. La opción inicial muestra disponibles; Todos los libros incluye agotados. Los totales indican coincidencias completas y cantidad visible por grupo. `selectLoanGroups` ordena activos por plazo ascendente e historial por devolución efectiva descendente sin modificar los arrays recibidos.

## Carga, cancelación y recuperación

`useResource` inicia un AbortController por petición. Cancela al cambiar de identificador o desmontar y comprueba la señal al resolver y rechazar, evitando respuestas tardías. La interfaz distingue carga, errores, ausencia de recurso y lista vacía. Reintentar crea una nueva consulta sin el escenario de error. No hay reintentos automáticos ocultos.

`bootstrap.jsx` exporta `start` sin ejecutarlo al importar. Espera a MSW antes de montar React, Redux y Router. `main.jsx` invoca el arranque y muestra una recuperación de inicio si falla. La URL del worker admite la ruta base del alojamiento.

En el navegador MSW deja pasar solicitudes estáticas no manejadas. En Jest, una petición no manejada falla incluso cuando la vista captura el error. Ambos entornos comparten los handlers.

## Escenarios de desarrollo

| URL antes del fragmento                   | Resultado            |
| ----------------------------------------- | -------------------- |
| `/?rest=error#/catalogo`                  | Error HTTP REST.     |
| `/?rest=slow#/catalogo`                   | Carga lenta REST.    |
| `/?rest=empty#/catalogo`                  | Catálogo vacío.      |
| `/?gql=error#/libros/orgullo-y-prejuicio` | Error GraphQL.       |
| `/?gql=slow#/usuarios`                    | Carga lenta GraphQL. |

`utils/scenarios.js` centraliza la lectura de escenarios para las páginas. Los handlers también comprueban el entorno. Producción ignora estas simulaciones, pero mantiene MSW para que la biblioteca funcione sin servidor real.

## Estilos

Tailwind se integra con su plugin de Vite. Las páginas usan sus utilidades para rejillas, separación, adaptación y tipografía; `global.css` define los tokens, componentes visuales y detalles de la referencia. Se sirven fotografía, cubiertas y fuentes locales. No se importa la plantilla comercial ni sus scripts. Los controles visibles tienen una acción implementada dentro del alcance de consulta.
