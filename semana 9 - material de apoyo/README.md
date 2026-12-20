# Lecturas para Todos

**Aplicación publicada:** [Abrir la biblioteca](https://crnahuas.github.io/EFT_S9_Cristian_Nahua_PFY2202/)  
**Repositorio público:** [EFT_S9_Cristian_Nahua_PFY2202](https://github.com/crnahuas/EFT_S9_Cristian_Nahua_PFY2202)

La carpeta hermana `semana 9/` contiene la aplicación, las pruebas, `evidencias/`, `coverage/`, `coverage-e2e/` y `test-results/`. Las evidencias forman parte del proyecto, incluidos registros, capturas e informe PDF. Esta carpeta `semana 9 - material de apoyo/` conserva guiones, documentación auxiliar, compilación, entregables y archivo de temporales. Los comandos `npm` de esta guía se ejecutan desde `semana 9/`. Las rutas `src/`, `public/`, `tests/` y `scripts/*.mjs` corresponden a esa carpeta del proyecto.

La distribución conserva las dos carpetas al mismo nivel. `scripts/rutas.cjs` centraliza las salidas y admite una ubicación alternativa mediante `EFT_APOYO_DIR`. Para consultar los informes, ejecuta `npm run informes` desde el proyecto y abre `http://127.0.0.1:4188/evidencias/informe.html`.

Biblioteca de consulta desarrollada para la Evaluación Final Transversal, semana 9 de Desarrollo Frontend II (PFY2202), por Cristián Nahuas. Permite descubrir libros, consultar copias disponibles y prestadas, conocer a sus prestatarios y revisar los préstamos de cada usuario con sus fechas.

La interfaz utiliza fondo crema, verde profundo y títulos serif. La búsqueda, las portadas y los datos bibliográficos organizan la navegación. El código y los componentes son propios; las cubiertas de ediciones reales proceden de Open Library y Memoria Chilena, con fuentes registradas en [Recursos](docs/RECURSOS.md).

## Ejecutar

Requiere Node.js 24 y npm. Desde la carpeta del proyecto `semana 9/`:

```bash
npm ci
npm start
```

Abre **http://127.0.0.1:5179/**. MSW responde a REST y GraphQL en el navegador; no necesitas un backend externo, credenciales ni variables secretas. La aplicación espera a que se active el Service Worker antes de solicitar datos.

## Un flujo de consulta completo

1. Desde **Inicio**, busca directamente por título, autor o ISBN, elige un género o pulsa **Explorar catálogo**. Una búsqueda desde el inicio incluye también títulos sin copias disponibles. En móvil, los libros destacados se recorren horizontalmente.
2. En **Catálogo**, filtra por género y busca por título, autor o ISBN. La consulta inicial muestra libros con copias disponibles. El selector **Todos los libros** permite incluir los agotados.
3. Cada género presenta un máximo de **10 libros**. La búsqueda se aplica a la colección completa antes de limitar los resultados, por lo que permite encontrar títulos que no aparecen entre los diez iniciales.
4. En cada tarjeta puedes ver título, autor, ISBN y copias disponibles/prestadas. **Quién tiene las copias** despliega los usuarios con préstamos activos y enlaza a sus lecturas.
5. Abre la portada o el título para ver la ficha del libro, sus copias y los préstamos activos, con fecha de préstamo y devolución prevista.
6. Selecciona una persona para consultar sus libros, plazos y devoluciones efectivas. Desde cada préstamo puedes abrir el libro correspondiente.
7. **Volver al catálogo** conserva los filtros mientras navegas. **Limpiar filtros** restaura la consulta y devuelve el foco a la búsqueda. Recargar inicia una sesión de consulta con filtros originales.

También puedes entrar directamente por **Comunidad** y buscar una persona por nombre, sin distinguir tildes ni mayúsculas. **Cómo consultar** explica este recorrido.

El sitio es de **solo consulta**, sin login ni creación, modificación o eliminación de registros. Solicitar o devolver una copia se realiza en la biblioteca.

## Datos y decisiones

La colección contiene 30 libros en 6 géneros, 8 personas ficticias y 15 préstamos: 12 activos y 3 devueltos. La narrativa contiene 13 títulos para verificar el límite; 12 tienen copias disponibles. El catálogo muestra hasta 10 de ellos inicialmente.

Los nombres de usuarios, las copias, los préstamos, los ISBN y las características de las ediciones son datos de demostración. Los títulos y autores identifican obras conocidas. Las treinta portadas corresponden a ediciones reales consultadas en Open Library y Memoria Chilena y se sirven localmente, junto con la fuente. Las referencias están en [Recursos](docs/RECURSOS.md) y la procedencia de cada cubierta en [Portadas](docs/PORTADAS.json); las imágenes no validan los ISBN ni el inventario de este conjunto de datos.

La fecha de referencia de los préstamos es **16 de diciembre de 2026**, independiente del reloj del equipo. Un préstamo activo cuyo plazo es anterior a esa fecha se presenta como **Plazo vencido**. Una devolución efectiva mueve el registro al historial y deja de descontar una copia. Los ISBN identifican ediciones ficticias de este conjunto de datos.

## Tecnologías y organización

React, React Router, Redux Toolkit con React Redux, Tailwind CSS, REST, GraphQL y MSW. Las pruebas usan Jest, React Testing Library y Cypress. Playwright añade una revisión en Chromium, Firefox y WebKit.

| Ubicación             | Responsabilidad                                                                 |
| --------------------- | ------------------------------------------------------------------------------- |
| `src/pages/`          | Inicio, catálogo, libro, comunidad, usuario y guía de consulta.                 |
| `src/components/`     | Tarjetas, encabezados, listas de préstamos, iconos y estados de solicitud.      |
| `src/state/`          | Store Redux y selectores puros para filtros, límites y agrupación de préstamos. |
| `src/services/`       | Clientes HTTP REST y GraphQL con validación.                                    |
| `src/contracts/`      | Contratos Zod compartidos para datos y relaciones.                              |
| `src/hooks/`          | Carga, cancelación, respuestas tardías y reintento.                             |
| `src/mocks/`          | Un solo conjunto de datos, relaciones y handlers usados por navegador y Jest.   |
| `src/bootstrap.jsx`   | Arranque exportado y testeable; espera a MSW antes de montar React.             |
| `tests/` y `cypress/` | Pruebas unitarias, integradas y recorridos completos.                           |
| `docs/`               | Integración, pruebas, pauta, guion Kaltura y entrega.                           |

[Arquitectura e integración](docs/INTEGRACION.md) describe los contratos y las decisiones sobre disponibilidad y estado.

## Pruebas y evidencias

```bash
npx cypress install
npm run evidencias
```

El comando verifica Prettier, ejecuta ESLint sin advertencias, Jest/RTL con cobertura y ambos specs Cypress en una única suite. Compila, inicia y cierra los servidores de desarrollo y producción automáticamente. Necesita los puertos 5179 y 4189 libres. Si alguno está ocupado, el comando se detiene antes de iniciar Cypress y conserva las evidencias anteriores. Detén el servidor de esa terminal con Ctrl+C y vuelve a ejecutar. Usa Electron, incluido con Cypress; para seleccionar otra instalación disponible puede usarse `CYPRESS_BROWSER=chrome npm run evidencias`.

Jest exige al menos **90%** en sentencias, ramas, funciones y líneas, por encima del mínimo académico superior al 70%. Cypress mide **cobertura de código E2E por separado**, con instrumentación Istanbul sobre los JS y JSX de `src/`, y exige **más del 50% en las cuatro métricas**. Los casos deben pasar sin omisiones ni pendientes. La cobertura E2E de desarrollo no se mezcla con Jest; la prueba de producción utiliza la compilación normal, sin instrumentación.

Abre [el informe verificable](<../semana 9/evidencias/informe.html>), [el resumen JSON](<../semana 9/evidencias/resumen.json>), [la cobertura Jest](<../semana 9/coverage/index.html>) y [la cobertura E2E](<../semana 9/coverage-e2e/index.html>). Los porcentajes reales y las fechas provienen de la ejecución, no se fijan manualmente en esta guía. [Pruebas](docs/PRUEBAS.md) incluye los escenarios y la matriz funcional.

Para la revisión complementaria:

```bash
npx playwright install chromium firefox webkit
npm run build
npm run test:navegadores
```

Genera capturas y resultados en `evidencias/`. Para abrir Cypress de forma interactiva, inicia desarrollo con `VITE_COVERAGE=true npm start`, inicia `npm run preview` en otra terminal después de compilar y ejecuta `npm run cypress:open`.

## Comandos

| Comando                                   | Uso                                                                      |
| ----------------------------------------- | ------------------------------------------------------------------------ |
| `npm start`                               | Desarrollo en 5179.                                                      |
| `npm run build`                           | Compilación normal en `dist/`.                                           |
| `npm run preview`                         | Vista previa en 4189.                                                    |
| `npm test` / `npm run test:coverage`      | Jest/RTL y cobertura.                                                    |
| `npm run test:e2e`                        | Suite Cypress con servidores y cobertura E2E.                            |
| `npm run test:navegadores`                | Revisión en tres motores y tres tamaños. Requiere compilación previa.    |
| `npm run lint` / `npm run lint:fix`       | ESLint.                                                                  |
| `npm run format` / `npm run format:check` | Formateo y comprobación Prettier.                                        |
| `npm run evidencias`                      | Verificación principal, logs, capturas e informe.                        |
| `npm run entrega`                         | Comprimido con fuentes, pruebas, documentación y evidencias verificadas. |

## Preparar la publicación en GitHub

La [guía para GitHub](docs/SUBIR_A_GITHUB.md) indica qué carpeta publicar y cómo conectar el repositorio remoto. La copia de publicación conserva el código, la documentación y las evidencias, con un README en la raíz.

## Preparar la entrega

El ZIP incluye el código y el material de apoyo en carpetas distintas. La documentación permanece disponible para la entrega y publicación del repositorio.

El [documento adicional de capturas](<../semana 9/evidencias/Cristian_Nahuas_PFY2202_EFT_Capturas.pdf>) reúne vistas del sistema y los resultados medidos.

La [matriz de la pauta](docs/PAUTA.md) relaciona sus ocho criterios con código y evidencias. El [guion Kaltura](docs/GUION_KALTURA.md) guía la demostración. [Entrega y publicación](docs/ENTREGA.md) explica el comprimido y lo que debe completarse en los servicios externos.

Para ensayar la narración, la [copia de lectura](docs/GUION_LECTURA.txt) separa lo que debes decir de las acciones de pantalla del guion completo.

La [vista para pantalla secundaria](docs/GUION_PANTALLA.html) se abre directamente en el navegador, sin servidor. Incluye letra grande ajustable, las acciones al lado de la narración, navegación por escena, pantalla completa y desplazamiento automático. Para actualizarla después de editar el guion, ejecuta `python3 scripts/generar-guion-pantalla.py` desde esta carpeta de material de apoyo.

El [checklist de grabación y entrega](docs/CHECKLIST_GRABACION_ENTREGA.md) distingue las comprobaciones realizadas de las demostraciones, publicaciones y entregas pendientes.

La [revisión de cumplimiento](docs/REVISION_EFT.md) registra los requisitos comprobados, las coberturas medidas y los pasos externos pendientes.

La aplicación y el repositorio público están publicados. La grabación personal en Kaltura y la carga en AVA son pasos externos pendientes. El texto de entrega de las instrucciones menciona un HTML con nombre de Semana1, pese a tratarse de la EFT de semana 9: confirma con el docente el nombre final sin alterar el contenido del proyecto.
