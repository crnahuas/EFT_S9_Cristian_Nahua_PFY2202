# Pruebas y criterios verificables

**Ubicación de archivos:** las rutas de código corresponden a la carpeta hermana `semana 9/`; la documentación auxiliar está en `semana 9 - material de apoyo/` y los resultados de pruebas y evidencias están dentro del proyecto. Los comandos `npm` se ejecutan desde el proyecto. Los informes se abren con `npm run informes` en `http://127.0.0.1:4188/evidencias/informe.html`.

Ejecuta `npm run evidencias` para formato, lint, Jest/RTL, compilación y Cypress. El informe principal conserva resultados, fechas, logs y capturas. No se importan datos mock directamente en las páginas para evitar las llamadas HTTP.

## Unitarias e integradas

| Archivo                  | Flujos y bordes                                                                                                                                                                        |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `tests/app.test.jsx`     | Inicio, género, límite, búsquedas, filtros conservados, libros agotados, vínculos libro-usuario-libro, fechas, historial, vencidos, sin préstamos, recursos desconocidos, menú y foco. |
| `tests/services.test.js` | REST, GraphQL real con variables, fixtures relacionados, cantidades, fechas, referencias inválidas, JSON, fallos HTTP/red y abortos.                                                   |
| `tests/state.test.js`    | Acciones consecutivas de Redux, stores aislados, selectores puros, 0/1/10/11 títulos, búsqueda por autor/ISBN, disponibles y agotados, orden y no mutación.                            |
| `tests/errors.test.jsx`  | Errores y reintentos de las vistas, carga, vacío, producción sin escenarios y respuestas tardías.                                                                                      |
| `tests/startup.test.jsx` | Importación sin arranque, espera a MSW, handlers compartidos, subdirectorio y fallos de inicio.                                                                                        |

Jest incluye todos los archivos JS y JSX de `src/`, también arranque y mocks. Los umbrales globales internos son 90% en sentencias, ramas, funciones y líneas. Los casos usan roles y etiquetas accesibles, esperan resultados observables y limpian DOM, URL, mocks y handlers. MSW falla ante peticiones no manejadas.

## Cypress y matriz funcional

La configuración `cypress/e2e/**/*.cy.js` descubre ambos specs. Una sola ejecución prueba desarrollo en 5179 y producción en 4189; cada entorno obtiene su URL correspondiente. Electron, incluido en Cypress, es el navegador predeterminado; `CYPRESS_BROWSER` permite elegir otro navegador instalado. Los helpers se encuentran en `cypress/support/commands.js`. Los casos tienen aislamiento, sin reintentos, pendientes ni omisiones permitidas.

| Requisito funcional                                | Recorridos que lo comprueban           |
| -------------------------------------------------- | -------------------------------------- |
| Acceso directo sin login y elección de género      | 01, 08 y 09.                           |
| Filtrado por género y máximo diez por género       | 01 y 02; bordes 0/1/10/11 en Jest.     |
| Búsqueda de un libro fuera de los diez iniciales   | 02.                                    |
| Título, autor, ISBN y disponibilidad               | 02 y 03; contratos y fixtures en Jest. |
| Usuarios con copias actualmente prestadas          | 03 y 09.                               |
| Usuario con libros, fecha de préstamo y devolución | 03 y 04.                               |
| Diferenciar activos, vencidos y devueltos          | 03 y 04.                               |
| Consulta de agotados y usuario sin préstamos       | 02 y 04.                               |
| Conservación de filtros durante navegación         | 02 y 03.                               |
| REST y GraphQL, errores y recuperación             | 05, 06 y 09.                           |
| Móvil y ausencia de desbordamiento                 | 07.                                    |
| Compilación, recarga y simulaciones desactivadas   | 09.                                    |

Los nueve recorridos están en `recorridos.cy.js` (01-08) y `produccion.cy.js` (09). Prueban servicios MSW reales del navegador; no usan cy.intercept para sustituirlos.

## Dos coberturas independientes

- **Jest:** `coverage/coverage-summary.json` e informe HTML. Umbral interno del 90%, superior al 70% solicitado.
- **Cypress:** `coverage-e2e/coverage-summary.json` e informe HTML. El servidor de desarrollo de pruebas se inicia con `VITE_COVERAGE=true`. `vite-plugin-istanbul` instrumenta los JS/JSX de `src/`; la suite recoge `window.__coverage__` después de cada caso y combina las muestras con Istanbul. Se generan HTML, JSON y LCOV; un porcentaje menor o igual al 50% en cualquiera de las cuatro métricas hace fallar el proceso.

La medición E2E incluye el código cargado de la aplicación, hooks, estado, servicios, arranque y mocks. App importa todas las páginas y el arranque carga los mocks, por lo que las rutas de la aplicación participan en la medición. Se recoge el estado de cobertura de la página al terminar cada caso: no se garantiza retener todas las instrucciones ejecutadas antes de una recarga o de otro cy.visit dentro del mismo caso. Esta limitación puede subestimar cobertura, no justifica atribuir instrucciones no registradas. El informe por archivo permite verificar su alcance.

La compilación normal de producción no se instrumenta. Sus recorridos verifican comportamiento, pero no se suman al informe de cobertura E2E. No se mezclan porcentajes de Jest y Cypress, y aprobar nueve de nueve casos no se presenta como 100% de cobertura.

La pauta no define cuál métrica representa su cobertura E2E. Se documentan las cuatro y se exige superar el 50% en todas, además de esta matriz de requisitos. Esta es una decisión de implementación; el docente puede precisar su interpretación.

## Revisión en navegadores

`npm run build && npm run test:navegadores` comprueba consulta de catálogo, libro y usuario en Chromium, Firefox y WebKit, con escritorio de 1440×1000, tablet de 820×1180 y móvil de 390×844. Conserva capturas por motor y tamaño, detecta errores JavaScript y desbordamiento horizontal. Añade un recorrido por motor para acceso directo y recarga desde `/lecturas-para-todos/`, en el puerto 4198. Las capturas se revisan visualmente para legibilidad, composición y recortes.

La documentación técnica utilizada incluye [instrumentación de Cypress](https://docs.cypress.io/app/tooling/code-coverage), [vite-plugin-istanbul](https://www.npmjs.com/package/vite-plugin-istanbul) y [Cypress.expose](https://docs.cypress.io/api/cypress-api/expose). Se utiliza la API expose de Cypress 16 para la URL pública del preview.
