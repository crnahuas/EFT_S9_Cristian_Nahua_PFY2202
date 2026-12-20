# Correspondencia con la pauta de la EFT

**Ubicación de archivos:** las rutas de código corresponden a la carpeta hermana `semana 9/`; la documentación auxiliar está en `semana 9 - material de apoyo/` y los resultados de pruebas y evidencias están dentro del proyecto. Los comandos `npm` se ejecutan desde el proyecto. Los informes se abren con `npm run informes` en `http://127.0.0.1:4188/evidencias/informe.html`.

Material base: instrucciones específicas forma B y pauta PFY2202, semana 9, suministradas por el alumno. El alcance es una biblioteca de consulta sin login y sin mutaciones de registros. Esta matriz indica implementación y evidencia; no asigna una calificación anticipada.

La [revisión de cumplimiento](REVISION_EFT.md) detalla el contraste con los documentos originales, las mediciones de la versión actual y los pasos pendientes de entrega.

| Criterio                             | Puntos | Implementación y evidencia                                                                                                                                                                                                                        |
| ------------------------------------ | -----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| React Router y React Redux           |     15 | Rutas en App, montaje HashRouter y Provider en bootstrap, slice Redux y selectores puros. Los filtros se conservan entre catálogo, libro y usuario. Jest y Cypress 02-03.                                                                         |
| Framework CSS y diseño adaptable     |     10 | Tailwind integrado en Vite, utilidades en las páginas y componentes visuales propios. Capturas de escritorio, tablet y móvil en tres motores.                                                                                                     |
| REST y GraphQL mock                  |     15 | Catálogo REST y consultas GraphQL de libros y usuarios. MSW compartido, buildSchema, contratos y cantidades derivadas de un conjunto de datos. Pruebas de servicios y recorridos 03, 05 y 09.                                                     |
| Unitarias, cobertura superior al 70% |     15 | Jest y RTL con servidor MSW estricto. Umbral interno 90% para las cuatro métricas. Resultados reales en coverage y evidencias; no se trasladan porcentajes del proyecto anterior.                                                                 |
| E2E, cobertura superior al 50%       |     10 | Nueve recorridos Cypress, instrumentación Istanbul e informe separado. Verificación estricta de más de 50% en líneas, ramas, funciones y sentencias.                                                                                              |
| Funcionalidad del caso               |     15 | Usuarios y sus libros, título/autor/ISBN, préstamos y devoluciones, filtro por género, máximo diez libros por género, copias y prestatarios actuales. Matriz de casos en PRUEBAS.md.                                                              |
| Presentación en video                |     10 | Guion preparado en GUION_KALTURA.md y evidencia reproducible. La grabación personal y entrega en Kaltura siguen pendientes.                                                                                                                       |
| Repositorio público y documentación  |     10 | Fuentes, README, arquitectura, pruebas, recursos y empaquetado preparados. Repositorio público publicado: [EFT_S9_Cristian_Nahua_PFY2202](https://github.com/crnahuas/EFT_S9_Cristian_Nahua_PFY2202). El envío del enlace en AVA sigue pendiente. |

Total: 100 puntos. Los resultados automatizados se consultan en [el informe](<../../semana 9/evidencias/informe.html>). La grabación y la publicación no se declaran realizadas por tener documentación o scripts preparados.

## Correcciones anteriores aplicadas

Estado con actualizaciones inmutables de Redux y pruebas de acciones consecutivas; contratos compartidos; relaciones y fechas explícitas; referencias React para foco; arranque MSW invocable sin efectos al importar; escenarios en un módulo común; selectores puros; Prettier y helpers Cypress; todos los specs en la misma configuración; aislamiento y errores ante peticiones no manejadas.

Las sesiones y su reapertura de Pulso no forman parte del nuevo caso. Su principio de preservar estado se aplica a los filtros al volver desde un libro. La devolución prevista y efectiva se modelan por separado para evitar perder el historial o descontar copias dos veces.

## Ambigüedades que deben aclararse antes de entregar

Las instrucciones generales piden código comprimido y video de semana 9, pero los pasos finales incluyen un HTML nombrado como Semana1. Confirmar nombre y formato con el docente. La pauta exige React Redux aunque las instrucciones no lo enumeren: se implementó. La cobertura E2E no define métrica: se entregan cuatro métricas y matriz funcional. El material no fija duración de video ni nombre de repositorio; no se inventan esos requisitos.
