# Evidencias de Lecturas para Todos

El [informe HTML](informe.html) reúne Prettier, ESLint, Jest/RTL, Cypress, las coberturas separadas y los resultados complementarios de navegadores. Se genera con npm run evidencias.

| Archivo                                     | Contenido                                                                  |
| ------------------------------------------- | -------------------------------------------------------------------------- |
| resumen.json                                | Fecha, estado de verificaciones, pruebas y coberturas reales.              |
| formato-salida.txt y lint-salida.txt        | Salidas originales de Prettier y ESLint.                                   |
| jest-resultados.json y jest-salida.txt      | Casos, resultados y cobertura Jest.                                        |
| cypress/resultados.json                     | Resultados por spec de una única ejecución Cypress, agrupados por entorno. |
| cypress-salida.txt y cypress/servidores.txt | Compilación, recorridos, cobertura y servidores.                           |
| cypress/capturas/                           | Capturas originales de aplicación y runner.                                |
| capturas/                                   | Producto en escritorio, tablet y móvil, por motor.                         |
| playwright-resultados.json                  | Revisión complementaria de Chromium, Firefox y WebKit.                     |

La cobertura Jest está en ../coverage y la cobertura E2E en ../coverage-e2e. No se suman entre sí. El documento adicional de capturas se encuentra en esta carpeta: `Cristian_Nahuas_PFY2202_EFT_Capturas.pdf`. Las evidencias y las coberturas pertenecen al proyecto y se incluyen con él en el ZIP. Los resultados de la semana 8 no se reutilizan como si correspondieran a esta biblioteca.

La publicación en [GitHub Pages](https://crnahuas.github.io/EFT_S9_Cristian_Nahua_PFY2202/) se comprobó con REST, GraphQL, portadas, historial, recarga y vista móvil. El registro está en [publicacion-github-pages.json](publicacion-github-pages.json).
