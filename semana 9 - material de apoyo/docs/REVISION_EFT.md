# Revisión de cumplimiento de la EFT

**Ubicación de archivos:** las rutas de código corresponden a la carpeta hermana `semana 9/`; la documentación auxiliar está en `semana 9 - material de apoyo/` y los resultados de pruebas y evidencias están dentro del proyecto. Los comandos `npm` se ejecutan desde el proyecto. Los informes se abren con `npm run informes` en `http://127.0.0.1:4188/evidencias/informe.html`.

Revisión local del 16 de diciembre de 2026. Se contrastó la aplicación actual con las instrucciones específicas PFY2202 EFT S9, Forma B, y la pauta de evaluación entregadas por el alumno. Esta revisión aporta evidencia de implementación y ejecución; no sustituye la calificación del docente.

## Resultado

La aplicación cumple los requisitos funcionales y técnicos comprobados. La entrega completa todavía requiere acreditar la presentación personal en Kaltura, la publicación en GitHub y la carga en AVA. La documentación y el código preparados localmente no acreditan esos pasos externos.

## Instrucciones funcionales

| Requisito                         | Comprobación                                                                                                                                                  | Resultado |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Acceso directo sin login          | Inicio y rutas de catálogo, libro, comunidad y usuario accesibles sin autenticación.                                                                          | Cumple    |
| Solo listado y consulta           | No hay formularios de alta, edición, eliminación, reserva o nuevos préstamos. GraphQL expone consultas y no declara `Mutation`; su POST transporta consultas. | Cumple    |
| Usuarios con sus libros prestados | Comunidad y perfiles muestran préstamos activos e historial. Cada registro contiene título, autor e ISBN y enlaza al libro.                                   | Cumple    |
| Fechas de préstamo y devolución   | Se muestran préstamo y devolución prevista; en el historial se añade la devolución efectiva. Se distinguen vencidos y devueltos.                              | Cumple    |
| Filtrado por género               | El selector Redux filtra la colección por género.                                                                                                             | Cumple    |
| Máximo de diez libros por género  | El selector limita después de filtrar. Narrativa contiene más de diez títulos y se comprueba el límite en Jest y Cypress.                                     | Cumple    |
| Copias prestadas y disponibles    | Se derivan desde los mismos préstamos; los devueltos no descuentan disponibilidad.                                                                            | Cumple    |
| Usuarios que tienen las copias    | Se despliegan desde cada tarjeta y se detallan en la ficha del libro, con enlaces al usuario.                                                                 | Cumple    |

Se verificaron 30 libros, 6 géneros, 8 usuarios y 15 préstamos; contratos y referencias coherentes, portadas locales existentes y máximo de 10 resultados por género. No se necesita añadir una acción para pedir libros: las instrucciones excluyen crear, modificar y eliminar registros.

## Pauta de evaluación

| Criterio                                    | Peso | Resultado local y evidencia                                                                                                                                                          |
| ------------------------------------------- | ---: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1. Navegación y estado                      |   15 | React Router, React Redux, rutas directas y conservación de filtros. Revisados en código, Jest, Cypress y Playwright.                                                                |
| 2. Framework CSS y diseño adaptable         |   10 | Tailwind integrado en Vite y utilizado en las páginas. Capturas de escritorio, tablet y móvil en tres motores, sin desbordamiento en los recorridos probados.                        |
| 3. REST y GraphQL con backend mock          |   15 | MSW responde al catálogo REST y a las consultas GraphQL de libros y personas. Esquema GraphQL ejecutable y validación de contratos. Probado también en producción.                   |
| 4. Unitarias con cobertura superior al 70 % |   15 | 59 pruebas Jest/React Testing Library aprobadas. Las cuatro métricas superan el 98 %.                                                                                                |
| 5. E2E con cobertura superior al 50 %       |   10 | 9 recorridos Cypress aprobados: 8 en desarrollo y 1 en producción, sin pendientes ni omisiones. Las cuatro métricas de cobertura E2E superan el 50 %.                                |
| 6. Requerimientos del caso                  |   15 | Todos los requisitos funcionales de la tabla anterior cuentan con implementación y comprobación.                                                                                     |
| 7. Video explicativo                        |   10 | Pendiente de acreditar: grabación personal en Kaltura mostrando funcionalidades, código, REST/GraphQL y ejecución de pruebas. Hay guion preparado.                                   |
| 8. Publicación en GitHub                    |   10 | Pendiente de acreditar: no se recibió un enlace público para verificar. Código, documentación y workflow están preparados; esta carpeta no contiene un repositorio Git inicializado. |

No se asignan puntos ni se declara una nota anticipada. Los pesos corresponden a la pauta, no a una calificación obtenida.

## Cobertura medida

| Métrica    | Jest/RTL | Cypress E2E |
| ---------- | -------: | ----------: |
| Líneas     |  99,56 % |     82,26 % |
| Sentencias |  99,19 % |     78,32 % |
| Ramas      |  98,84 % |     68,45 % |
| Funciones  |  98,33 % |     85,05 % |

Fuentes: `evidencias/resumen.json`, `coverage/coverage-summary.json` y `coverage-e2e/coverage-summary.json`. Las coberturas se miden por separado. Aprobar todos los casos no equivale a cubrir el 100 % del código. Los resultados complementarios de los 12 recorridos Playwright se consultan en `evidencias/playwright-resultados.json`.

## Correcciones de esta revisión

- Actualización del README para describir el diseño y las portadas actuales; eliminación de la atribución incorrecta de las cubiertas como diseños propios.
- Exclusión de temporales y del runtime de Modernize del análisis de ESLint; el código de la aplicación y las pruebas siguen incluidos. Exclusión de Modernize del comprimido para evitar incorporar herramientas ajenas a la entrega.
- Regeneración de resultados, coberturas, capturas, documento adicional y comprimido desde la versión actual.
- Selección de Electron, incluido con Cypress, como navegador predeterminado. La primera ejecución con Chrome 159 agotó el límite de carga al cambiar entre escenarios; el resultado fallido no se presentó como aprobado. La ejecución completa con Electron 150 pasó los nueve casos. El log de Chrome se conserva en `evidencias/revision-chrome-salida.txt` y `CYPRESS_BROWSER` permite elegir otro navegador.

## Entregables y pasos pendientes

- Código y recursos: `entrega/Cristian_Nahuas_PFY2202_EFT_Semana9.zip`, acompañado de su SHA-256.
- Documento adicional: `evidencias/Cristian_Nahuas_PFY2202_EFT_Capturas.pdf` dentro del proyecto.
- Video personal en Kaltura: pendiente de acreditar.
- Repositorio público de GitHub y comprobación del enlace: pendiente de acreditar.
- Subida de los archivos y enlace a AVA: pendiente de acreditar.
- Confirmación del nombre final con el docente: las instrucciones generales describen la EFT de semana 9, pero el paso de subida menciona un HTML de Semana1. Se conserva el comprimido de semana 9 y se registra la contradicción; no se da por resuelta.

## Fuentes originales

- `PFY2202_EFT_S9_Instrucciones_específicas (forma B).docx`, en Downloads: requisitos del producto, alcance, presentación y entrega.
- `PFY2202_EFT_S9_Pauta de evaluación.docx`, en Downloads: ocho criterios, con total de 100 puntos.

## Verificación posterior a la separación de carpetas

Los resultados de la reorganización están en `evidencias/resumen.json`: 59 pruebas unitarias, 9 recorridos Cypress y 12 comprobaciones Playwright aprobados. La fecha de cada ejecución figura en ese archivo. El código, informes y evidencias están en `semana 9/`; la documentación auxiliar, compilación y entregables están en `semana 9 - material de apoyo/`.
