# Subir Lecturas para Todos a GitHub

**Publicado:** [EFT_S9_Cristian_Nahua_PFY2202](https://github.com/crnahuas/EFT_S9_Cristian_Nahua_PFY2202). **Aplicación:** [GitHub Pages](https://crnahuas.github.io/EFT_S9_Cristian_Nahua_PFY2202/). `main` conserva el código y las evidencias; `gh-pages` contiene la compilación publicada.

La copia preparada está en `entrega/lecturas-para-todos-eft-github/`, dentro del material de apoyo. Contiene código, documentación y evidencias. Conserva las dos carpetas al mismo nivel y tiene un README y un workflow en la raíz.

## Publicar la copia preparada

1. En GitHub crea un repositorio **público**. El nombre de esta entrega es `EFT_S9_Cristian_Nahua_PFY2202`. Déjalo vacío: el README y los archivos iniciales ya están preparados localmente.
2. Abre esta carpeta en tu editor o cliente Git:

   ```text
   /Users/cristian/Documents/Duoc IX Periodo /Desarrollo Frontend/semana 9 - material de apoyo/entrega/lecturas-para-todos-eft-github
   ```

3. Copia la URL que GitHub proporciona para tu repositorio. Desde esa carpeta conecta `origin` y sube la rama `main`:

   ```bash
   git remote add origin URL_DEL_REPOSITORIO
   git push -u origin main
   ```

   Sustituye `URL_DEL_REPOSITORIO` por la URL real. La autenticación se realiza con tu cuenta mediante tu cliente Git o el mecanismo de credenciales configurado. No guardes tokens dentro del proyecto.

4. Abre el repositorio en una ventana privada y comprueba el README, ambas carpetas y las evidencias. Revisa también la pestaña **Actions**.
5. Copia el enlace público para AVA y para mostrarlo al cerrar la presentación.

El código y la web están publicados. Los pasos anteriores quedan como referencia para una publicación nueva.

## Contenido preparado

- Código y recursos locales, `package.json` y `package-lock.json`.
- Pruebas Jest/RTL, Cypress y Playwright.
- Evidencias, capturas, informe PDF y coberturas separadas dentro de `semana 9/`.
- Documentación y guiones dentro del material de apoyo.
- README de entrada, reglas de exclusión y GitHub Actions ajustado a las dos carpetas.

Las dependencias, entornos Python, cachés, compilaciones, archivos del sistema y temporales se excluyen. Los diagnósticos de fallos anteriores permanecen en `evidencias/diagnosticos/`; el resultado vigente es `evidencias/resumen.json`.

## Si cambias el proyecto después de preparar la copia

La carpeta de publicación es una copia de los originales. Los cambios posteriores no se sincronizan solos. Antes de subir, actualiza los archivos correspondientes y revisa `git status` y `git diff`.

Para crear otra copia desde el material de apoyo, usa una carpeta nueva:

```bash
python3 scripts/preparar-github.py --destino entrega/otra-copia-github
```

El generador conserva intacto un destino existente. Una copia nueva necesita su propio `git init -b main`, `git add .` y `git commit` antes de conectarse al repositorio remoto.

Referencia: [Agregar código local a GitHub](https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github).
