# Entrega y publicación

## Carpetas

`semana 9/` contiene el código, las dependencias, las pruebas, evidencias, capturas, coberturas, resultados y el PDF de verificación. La carpeta hermana `semana 9 - material de apoyo/` contiene esta documentación, guiones, compilación y entregables. Mantén ambas carpetas al mismo nivel. El ZIP conserva esa separación; los comandos `npm` se ejecutan dentro del proyecto.

## Material preparado localmente

Código fuente, assets locales, package-lock.json, pruebas, configuraciones, README, contratos, matriz de pauta, guion Kaltura e informes. El documento adicional de capturas se genera a partir de la aplicación ejecutada. El comprimido debe excluir node_modules, dist, carpetas .git, archivos privados y temporales.

Antes de ejecutar la cadena completa desde `semana 9/`, prepara una vez el entorno Python en la carpeta de apoyo, como indica la sección siguiente. Detén cualquier servidor manual en 5179 y 4189 antes de Cypress; Playwright también necesita el puerto 4198 libre. El comando de pruebas gestiona sus propios servidores.

```bash
npm ci
npx cypress install
npx playwright install chromium firefox webkit
npm run evidencias
npm run build
npm run test:navegadores
node scripts/generar-evidencias.mjs --solo-informe
"../semana 9 - material de apoyo/.venv/bin/python" "../semana 9 - material de apoyo/scripts/generar-documento.py"
npm run entrega
```

`npm run entrega` verifica que la evidencia principal sea correcta y exista el documento adicional de capturas antes de producir `entrega/Cristian_Nahuas_PFY2202_EFT_Semana9.zip` en el material de apoyo. Revisa que el nombre final coincida con el indicado por el docente.

## Regenerar el documento adicional

Las capturas se obtienen con Playwright desde la aplicación real. Ejecuta los siguientes comandos desde `semana 9 - material de apoyo/`. Para regenerar el PDF, instala ReportLab en un entorno Python independiente:

```bash
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements-docs.txt
.venv/bin/python scripts/generar-documento.py
```

El documento recoge resultados de `evidencias/resumen.json` y las capturas preparadas por `npm run test:navegadores`; se genera después de las verificaciones. Este entorno Python solo sirve para regenerar el documento, no para ejecutar la aplicación.

Ejecuta `node scripts/generar-evidencias.mjs --solo-informe` después de Playwright para incorporar sus resultados al resumen y al informe HTML. Después regenera el PDF y, al final, el comprimido. `npm run evidencias` actualiza la verificación principal, pero no vuelve a generar el PDF ni el ZIP; `npm run entrega` exige que el PDF exista, sin comprobar por sí solo si sus capturas son las más recientes.

## Pasos externos pendientes

La grabación en Kaltura requiere al alumno y su cuenta institucional. El repositorio público está en [EFT_S9_Cristian_Nahua_PFY2202](https://github.com/crnahuas/EFT_S9_Cristian_Nahua_PFY2202) y la aplicación en [GitHub Pages](https://crnahuas.github.io/EFT_S9_Cristian_Nahua_PFY2202/). La subida a AVA todavía debe realizarse. No se crean repositorios ni se publican archivos automáticamente al ejecutar los comandos locales. El guion está en GUION_KALTURA.md.

Las instrucciones se contradicen entre un comprimido de semana 9 y un HTML con nombre de Semana1. Conserva el comprimido, el documento de capturas, el video y el enlace del repositorio, y confirma el formato definitivo en AVA.

## Publicar la aplicación cuando corresponda

El repositorio debe contener fuentes y recursos con instalación reproducible. Una publicación estática utiliza el contenido de `semana 9 - material de apoyo/dist/`, incluido mockServiceWorker.js. Se debe servir mediante HTTP local o HTTPS remoto, no abrir index.html con file://. El worker se mantiene en producción; los escenarios de error se desactivan.

Para un alojamiento en subdirectorio:

```bash
npm run build -- --base /nombre-del-repositorio/
npm run preview -- --base /nombre-del-repositorio/
```

HashRouter permite acceso directo y recargas. Comprueba los enlaces de catálogo, libro y usuario desde la URL publicada y verifica la activación del Service Worker. Ajusta el nombre del repositorio a su URL real; no se da por existente una dirección que todavía no se ha publicado.

## Abrir informes sin mezclar archivos con el código

Desde el proyecto, ejecuta `npm run informes` y abre `http://127.0.0.1:4188/evidencias/informe.html`. El puerto 4188 sirve los informes del proyecto; la aplicación sigue en 5179 y su vista previa en 4189.

## GitHub Pages de esta entrega

La rama `main` contiene los fuentes, la documentación y las evidencias. La rama `gh-pages` contiene la compilación, publicada desde su raíz (`/`).

Para compilar una actualización desde `semana 9/`:

```bash
npm run build -- --base /EFT_S9_Cristian_Nahua_PFY2202/
```

El contenido generado en `semana 9 - material de apoyo/dist/`, incluido `mockServiceWorker.js`, se actualiza en `gh-pages` junto con `.nojekyll`. Un commit nuevo en `main` no reemplaza por sí solo la compilación de esa rama.

La verificación del sitio público está en `semana 9/evidencias/publicacion-github-pages.json`.
