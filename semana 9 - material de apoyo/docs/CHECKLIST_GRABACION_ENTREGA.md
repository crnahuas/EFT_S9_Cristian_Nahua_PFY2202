# Checklist de grabación y entrega de la EFT

**Revisión:** 19 de diciembre de 2026, hora de Chile.  
**Proyecto:** Lecturas para Todos · PFY2202 · EFT semana 9.

`[x]` significa comprobado en archivos o en el ensayo automatizado. `[ ]` significa pendiente de realizar o de acreditar. Una acción prevista en el guion no demuestra que ya esté grabada o entregada.

## Ubicación del material

El código permanece en `semana 9/`. Los documentos auxiliares y guiones están en `semana 9 - material de apoyo/`; las evidencias y coberturas están dentro del proyecto. Los comandos `npm` se ejecutan en el proyecto; el entorno Python y el generador PDF están en el material de apoyo. La URL actual del informe es `http://127.0.0.1:4188/evidencias/informe.html`, mediante `npm run informes`.

## Resultado de la revisión

**Web publicada:** [Lecturas para Todos](https://crnahuas.github.io/EFT_S9_Cristian_Nahua_PFY2202/). **Repositorio:** [EFT_S9_Cristian_Nahua_PFY2202](https://github.com/crnahuas/EFT_S9_Cristian_Nahua_PFY2202).

El guion cubre los ocho criterios de la pauta. Se corrigieron omisiones de demostración y el orden de actualización de entregables. No se detectó una función del caso que deba añadirse a la aplicación para realizar este recorrido.

El repositorio público y la web están publicados y comprobados. Siguen pendientes de acreditar el ensayo, la grabación en Kaltura y la entrega en AVA. La verificación del sitio está en `evidencias/publicacion-github-pages.json`.

## Simplificación del guion · 20 de diciembre de 2026

- [x] Frases más cortas y acciones separadas por pantalla, conservando los ocho criterios de la pauta.
- [x] HTML con 28 pasos breves dentro de las diez escenas; cada paso tiene hasta cuatro instrucciones numeradas y su narración correspondiente.
- [x] REST y GraphQL distinguen el filtro de Red del buscador de la biblioteca. El historial de Jane Eyre permanece en el perfil de Camila.
- [x] Narración TXT y HTML generados desde el mismo Markdown para mantenerlos sincronizados.
- [x] Navegación, cierres alternativos y distribución comprobados en el HTML, sin errores de página. Esta comprobación no modifica los resultados académicos de las pruebas de la aplicación.

## Comprobado y corregido en el guion

- [x] Contraste con las instrucciones originales Forma B y los ocho criterios de la pauta.
- [x] Alcance correcto: acceso directo, sin login y sin altas, reservas, edición o nuevos préstamos.
- [x] Identidad de libros, usuarios, ISBN, cantidades y fechas contrastada con los datos mock.
- [x] Incorporada la demostración de la búsqueda del inicio y de la página Cómo consultar.
- [x] Indicados los enlaces para volver a Comunidad y Catálogo sin depender del botón Atrás del navegador.
- [x] Añadida la demostración de Tab y Escape para respaldar la explicación del teclado.
- [x] Añadida la selección de una petición completada con estado 200 al mostrar la red.
- [x] Ampliado el bloque de código a 3–4 minutos. La estimación total queda en 15–18 minutos; no es una duración impuesta por la pauta.
- [x] Indicadas la versión recomendada de Node y la preparación de los archivos usados en la demostración, incluido el spec de producción.
- [x] Conservada la parada del servidor manual antes de Cypress y su reinicio para abrir los informes.
- [x] Corregido el orden de preparación final: pruebas, capturas, resumen/informe, PDF y después ZIP.
- [x] Sincronizada la copia de narración TXT con el guion Markdown, incluidos sus dos cierres alternativos.

## Corrección de Cypress · 20 de diciembre de 2026

- [x] Detectado el conflicto con el servidor normal en 5179: los nueve recorridos pasaban, pero no había datos de cobertura.
- [x] El ejecutor comprueba 5179 y 4189 antes de borrar evidencias y verifica que el servidor de desarrollo tenga instrumentación.
- [x] Comprobado el rechazo de un puerto ocupado sin modificar los resultados guardados.
- [x] Nueva ejecución completa aprobada: formato, ESLint, 59 unitarias y 9 recorridos Cypress; cobertura E2E de líneas 82,26 %. La fecha exacta está en `evidencias/resumen.json`.
- [x] Preparado el entorno Python del material de apoyo para regenerar el PDF con los resultados actuales.

## Ensayo automatizado del recorrido

Se comprobó en Chromium, con escritorio y móvil de 390 × 844. Resultado: **12 comprobaciones correctas y ningún error JavaScript de página registrado**. La evidencia está en [revision-guion.json](<../../semana 9/evidencias/revision-guion.json>).

| Comprobación                                                                 | Resultado  |
| ---------------------------------------------------------------------------- | ---------- |
| Fechas, copias, prestatarios e identidades de los ejemplos                   | Comprobado |
| Acceso directo y búsqueda desde Inicio                                       | Comprobado |
| Narrativa: 10 de 12 disponibles y 10 de 13 totales                           | Comprobado |
| Búsqueda por título fuera de los diez, autor e ISBN                          | Comprobado |
| Copias y prestatarios de Orgullo y prejuicio                                 | Comprobado |
| Camila, historial de Jane Eyre y conservación del ISBN al volver             | Comprobado |
| La metamorfosis agotada, Valentina con vencido y Gabriel sin préstamos       | Comprobado |
| Recuperación de búsqueda vacía y página de ayuda                             | Comprobado |
| REST y operaciones GraphQL BookDetail/UserDetail con las variables indicadas | Comprobado |
| Error REST controlado y recuperación mediante Reintentar                     | Comprobado |
| Móvil, libros desplazables, menú y foco con Tab/Escape                       | Comprobado |
| Acceso al informe mediante la URL indicada en el guion                       | Comprobado |

Este ensayo no es una grabación de Kaltura ni una nueva ejecución de las suites Jest, Cypress o Playwright del informe académico. Los resultados guardados de esas suites siguen fechados el **16 de diciembre de 2026**: 59 unitarias, 9 Cypress y 12 Playwright aprobados. En el video deben mostrarse los resultados que produzca su ejecución real.

## Correspondencia con la pauta

| Criterio                                    | Escenas del guion | Evidencia que debes mostrar en el video                                                     |
| ------------------------------------------- | ----------------- | ------------------------------------------------------------------------------------------- |
| 1. React Router y React Redux               | 3 y 6             | Navegación, filtros conservados, Routes, Provider, store y selectores.                      |
| 2. Framework CSS y diseño adaptable         | 6 y 8             | Integración y utilidades Tailwind, más recorrido móvil.                                     |
| 3. REST y GraphQL con backend mock          | 5 y 6             | GET y POST completados, payload/variables, respuestas, handlers MSW y esquema.              |
| 4. Unitarias con cobertura superior al 70 % | 9                 | Ejecución Jest/RTL, casos aprobados y tabla de cobertura de esa ejecución.                  |
| 5. E2E con cobertura superior al 50 %       | 9                 | Ejecución Cypress en desarrollo/producción y su cobertura independiente.                    |
| 6. Funcionalidad del caso                   | 1–4               | Usuarios, libros, título/autor/ISBN, fechas, copias, prestatarios y máximo diez por género. |
| 7. Presentación explicativa                 | 1–10              | Grabación en Kaltura con pantalla, voz, código, integraciones y pruebas visibles.           |
| 8. Repositorio público y documentación      | 10                | URL pública real y estructura con fuentes, recursos, pruebas y README.                      |

La tabla indica dónde se demuestra cada criterio; no asigna puntajes ni una calificación anticipada.

## Pendiente antes de grabar

- [ ] Revisar en AVA el instructivo de Kaltura y cualquier indicación adicional de duración o formato del video. No se recibió ese instructivo en los archivos revisados.
- [ ] Confirmar con el docente el nombre y formato final de entrega: el material mezcla EFT de semana 9 con un HTML llamado Semana1.
- [x] Repositorio público publicado: [EFT_S9_Cristian_Nahua_PFY2202](https://github.com/crnahuas/EFT_S9_Cristian_Nahua_PFY2202).
- [x] Comprobar sin autenticación el acceso público al código, recursos, pruebas, documentación, `package.json` y `package-lock.json`.
- [ ] Hacer un ensayo cronometrado con los cambios de pantalla y la búsqueda de fragmentos de código. Ajustar el tiempo a cualquier instrucción adicional del curso.
- [ ] Probar unos segundos de captura de voz y pantalla en Kaltura; comprobar volumen y legibilidad de navegador, editor y terminal.
- [ ] Preparar las dos terminales y comprobar que no quedan servidores adicionales ocupando los puertos de las pruebas.

Node.js **v24.21.0** se comprobó en este equipo durante la revisión. No se modificó el código de la aplicación ni se reinstalaron sus dependencias para revisar el guion.

## Pendiente de demostrar en la grabación

Marca cada punto después de revisar el video, no solo por tener su texto preparado.

- [ ] Escenas 1–2: alcance sin login, búsqueda del inicio, género, máximo diez, búsqueda por autor e ISBN.
- [ ] Escena 3: copias, prestatarios, fechas previstas y efectivas, historial y filtros conservados.
- [ ] Escena 4: agotados, préstamo vencido, persona sin préstamos, búsqueda sin resultados y ayuda.
- [ ] Escena 5: solicitudes REST y GraphQL, método, estado, variables y respuesta mock.
- [ ] Escena 6: Router, Redux, Tailwind, componentes, servicios, mocks y lógica de disponibilidad explicados con el código visible.
- [ ] Escena 7: error controlado y recuperación con Reintentar.
- [ ] Escena 8: móvil y cierre del menú con Escape, mostrando el retorno del foco.
- [ ] Escena 9: ejecución en tiempo real de Jest/RTL y Cypress, sin fallos ni omisiones, y lectura de coberturas separadas.
- [ ] Escena 9: `evidencias/resumen.json` de esa ejecución con `ok: true`, fecha correcta e informe accesible.
- [ ] Escena 10: documentación, repositorio público real, PDF y ZIP. Usar únicamente el cierre final que corresponda al estado real del proyecto.

## Pendiente después de grabar

- [ ] Revisar la reproducción completa en Kaltura: voz, pantalla, final de las pruebas y ausencia de fragmentos que atribuyan resultados antiguos a una ejecución nueva.
- [ ] Comprobar el acceso al video para el docente según el instructivo institucional.
- [ ] Actualizar los resultados complementarios y entregables si se volvieron a ejecutar pruebas: seguir la cadena de [ENTREGA.md](ENTREGA.md).
- [x] Preparar el entorno `.venv` con ReportLab: instalado en el material de apoyo el 20 de diciembre de 2026.
- [ ] Regenerar el PDF después de las capturas y del resumen actualizado; regenerar el ZIP al final y comprobar su SHA-256.
- [ ] Subir a AVA los archivos y enlaces que correspondan al formato confirmado: código/ZIP, documento de capturas, GitHub y video.
- [ ] Reabrir lo subido, comprobar los enlaces y guardar el comprobante de entrega que proporcione la plataforma.

El repositorio y GitHub Pages se publicaron el 20 de diciembre de 2026. Los pasos de Kaltura/AVA requieren la cuenta del alumno y siguen pendientes de acreditar. Tener los documentos preparados no permite marcar esas casillas como completadas.
