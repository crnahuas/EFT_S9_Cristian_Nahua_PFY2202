# Guion de presentación en Kaltura

**Proyecto:** Lecturas para Todos · EFT semana 9 · Desarrollo Frontend II, PFY2202.  
**Presenta:** Cristián Nahuas.  
**Duración orientativa:** 15 a 18 minutos, contando las pruebas y los cambios de pantalla. La pauta revisada no fija una duración obligatoria.  
**Revisión del guion:** 20 de diciembre de 2026.

Abre [GUION_PANTALLA.html](GUION_PANTALLA.html) en tu pantalla secundaria. En cada paso, sigue **Qué hacer** y después lee **Qué decir** mientras señalas el resultado. Pulsa **Siguiente** cuando termines. Puedes hablar con tus propias palabras.

La copia [GUION_LECTURA.txt](GUION_LECTURA.txt) sirve para ensayar la narración. El [checklist](CHECKLIST_GRABACION_ENTREGA.md) conserva los pendientes de grabación y entrega.

## Preparación antes de grabar

1. Abre el proyecto en el editor: `semana 9/`. Este guion está en la carpeta hermana `semana 9 - material de apoyo/docs/`.
2. Abre dos terminales en la carpeta del proyecto. Si necesitas ubicarte, copia este comando:

   ```bash
   cd "/Users/cristian/Documents/Duoc IX Periodo /Desarrollo Frontend/semana 9"
   ```

3. En la terminal A ejecuta:

   ```bash
   npm start
   ```

4. Abre `http://127.0.0.1:5179/`. Deja libre la terminal B. Antes de las pruebas detendrás el servidor de la terminal A.
5. Prepara letra legible en el navegador, editor y terminal. Cierra notificaciones y prueba unos segundos de voz y pantalla en Kaltura.
6. Si vas a grabar el cierre final, ten abierto el repositorio público y comprueba su acceso en una ventana privada.

### Archivos para tener a mano

- Navegación: `src/App.jsx` y `src/bootstrap.jsx`.
- Filtros: `src/state/store.js` y `src/state/selectors.js`.
- Componentes y estilos: `src/components/BookCard.jsx`, `src/pages/Catalog.jsx`, `vite.config.js` y `src/styles/global.css`.
- Datos: `src/services/api.js`, `src/mocks/handlers.js`, `src/mocks/schema.js` y `src/mocks/library.js`.
- Respuestas y errores: `src/contracts/schemas.js` y `src/hooks/useResource.js`.
- Pruebas: `tests/app.test.jsx`, `cypress/e2e/recorridos.cy.js` y `cypress/e2e/produccion.cy.js`.

### Solo si necesitas preparar el equipo

Comprueba `node --version`. La versión recomendada para esta entrega es Node.js 24. Si faltan dependencias, instala antes de grabar:

```bash
npm ci
npx cypress install
```

### Si no aparece una petición en Red

Comprueba que el círculo de grabación esté rojo y **Fetch/XHR** seleccionado. Si no ves el campo **Filter**, pulsa el embudo. Recarga la página para generar otra petición. Elige siempre una fila con estado **200**, no una cancelada.

**Dos campos distintos:** `api/catalog` y `graphql` se escriben en **Filter de Red**. `orgullo` se escribe en el **buscador de la biblioteca**. Las consultas y variables las envía la aplicación; tú solo las muestras.

## 1. Presentación · 40 segundos

**Mostrar**

1. Deja abierta la página de inicio, con el nombre y las portadas visibles.

**Decir**

> Hola, soy Cristián Nahuas. Voy a presentar mi EFT de Desarrollo Frontend II: la biblioteca Lecturas para Todos.
>
> La aplicación permite consultar libros, copias disponibles y préstamos de los usuarios. El acceso es directo y el alcance es de consulta, según las instrucciones del caso.

## 2. Buscar y filtrar libros · 2 minutos

### 2.1 Buscar desde el inicio

**Mostrar**

1. En Inicio, escribe `orgullo` en **Buscar en el catálogo** y pulsa **Buscar**.
2. Señala el título, autor, ISBN y cantidades de **Orgullo y prejuicio**.

**Decir**

> Desde el inicio puedo buscar un libro. Cada resultado muestra su título, autor, ISBN y las copias disponibles y prestadas.

### 2.2 Comprobar el máximo de diez

**Mostrar**

1. Pulsa **Inicio** en la navegación y entra a **Narrativa**.
2. Señala **10 de 12 libros**.
3. En **Disponibilidad**, elige **Todos los libros**. Señala **10 de 13 libros**.
4. En el buscador del catálogo escribe `retrato`. Aparece **El retrato de Dorian Gray**.

**Decir**

> Por género se muestran como máximo diez libros. Al elegir Todos los libros, también se incluyen los que tienen todas sus copias prestadas.
>
> La búsqueda revisa los títulos antes de aplicar ese límite. Por eso encuentro El retrato de Dorian Gray, aunque no estaba entre los diez primeros.

### 2.3 Buscar por autor e ISBN

**Mostrar**

1. Reemplaza `retrato` por `Jane Austen`. Aparecen **Orgullo y prejuicio** y **Persuasión**.
2. Reemplaza el texto por `9789560000019`. Queda **Orgullo y prejuicio**.

**Decir**

> También puedo buscar por autor o por ISBN. Jane Austen devuelve dos títulos; el ISBN identifica un libro específico.

## 3. Consultar préstamos y devoluciones · 1 minuto y 30 segundos

### 3.1 Abrir Orgullo y prejuicio

**Mostrar**

1. En la tarjeta, abre **Quién tiene las copias (2)**: aparecen Camila Rojas y Tomás Herrera.
2. Abre el título del libro. Señala **1 disponible**, **2 prestadas** y **3 copias en total**.
3. Baja a los préstamos: ambos comenzaron el **1 de diciembre de 2026**. La devolución prevista es el **22 de diciembre** para Camila y el **20** para Tomás.

**Decir**

> Orgullo y prejuicio tiene tres copias: una disponible y dos prestadas. Aquí veo quién tiene cada préstamo, cuándo comenzó y cuándo debe devolverlo.

### 3.2 Ver el historial de Camila

**Mostrar**

1. Haz clic en **Camila Rojas** y señala sus **tres préstamos activos**.
2. Baja a **Libros devueltos**. En la fila **Jane Eyre**, señala la devolución prevista del **12 de diciembre** y la devolución efectiva del **10 de diciembre de 2026**.

**Decir**

> En el perfil de Camila veo sus préstamos activos y su historial. Jane Eyre estaba previsto para el doce de diciembre y fue devuelto el diez. Aquí se distinguen ambas fechas.

### 3.3 Abrir Jane Eyre y volver

**Mostrar**

1. Desde esa fila, abre **Jane Eyre**. Señala **4 disponibles** y **0 préstamos activos**.
2. Pulsa **Volver al catálogo**. El ISBN de la búsqueda sigue escrito.

**Decir**

> Jane Eyre no tiene préstamos activos. La devolución anterior se consulta en el historial de Camila. Al volver al catálogo, se conserva mi búsqueda.

## 4. Otros estados y ayuda · 1 minuto y 15 segundos

### 4.1 Un libro sin copias disponibles

**Mostrar**

1. Pulsa **Limpiar filtros** y elige **Todos los libros** en Disponibilidad.
2. Busca `metamorfosis` y abre **La metamorfosis**.
3. Señala **0 disponibles**, **1 prestada** y el aviso de que todas las copias están prestadas.

**Decir**

> También puedo consultar un libro sin copias disponibles. La metamorfosis tiene su única copia prestada y la aplicación lo indica.

### 4.2 Un préstamo vencido y un usuario sin préstamos

**Mostrar**

1. Entra a **Comunidad**, busca `valentina` y abre **Valentina Soto**. Señala **Plazo vencido** en El principito.
2. Pulsa **Volver a la comunidad**, reemplaza la búsqueda por `gabriel` y abre **Gabriel Fuentes**. No tiene préstamos activos.

**Decir**

> El perfil de Valentina muestra un préstamo vencido. El estado usa la fecha de referencia del proyecto, dieciséis de diciembre de dos mil veintiséis.
>
> En cambio, Gabriel no tiene préstamos activos. La aplicación también informa ese caso.

### 4.3 Una búsqueda sin resultados y la ayuda

**Mostrar**

1. Pulsa **Catálogo** en la navegación y busca `zzzz`. Señala el mensaje y pulsa **Restablecer búsqueda**.
2. Abre **Cómo consultar** y muestra las instrucciones.
3. Pulsa **Consultar libros** para volver al catálogo.

**Decir**

> Si una búsqueda no encuentra libros, puedo restablecerla. La sección Cómo consultar explica cómo buscar, revisar las copias y consultar los préstamos.

## 5. Mostrar REST y GraphQL · 1 minuto y 30 segundos

### 5.1 Abrir Red

**Mostrar**

1. Abre `http://127.0.0.1:5179/#/catalogo`.
2. Pulsa **⌘ + ⌥ + I** y selecciona **Network / Red**. Si no ves la pestaña, busca en **»**.
3. Pulsa **Fetch/XHR** y localiza el campo **Filter / Filtrar**.

**Decir**

> En Red voy a mostrar cómo la aplicación obtiene la información.

### 5.2 REST: cargar el catálogo

**Mostrar**

1. En **Filter de Red**, escribe `api/catalog`.
2. Recarga con **⌘ + R**. Selecciona la fila **catalog** con estado **200**.
3. En **Headers / Encabezados**, señala **GET** y la dirección `/api/catalog`.
4. En **Response / Respuesta**, muestra `books` y `genres`.

**Decir**

> El catálogo usa una petición REST GET. La respuesta contiene los libros, sus géneros y la disponibilidad que muestra la página.

### 5.3 GraphQL: abrir un libro

**Mostrar**

1. En **Filter de Red**, reemplaza `api/catalog` por `graphql`.
2. En la **biblioteca**, pulsa **Todos los géneros**, elige **Todos los libros** y busca `orgullo`.
3. Abre **Orgullo y prejuicio**. Selecciona la nueva fila **graphql** con estado **200**. En **Headers**, señala **POST**.
4. En **Payload / Carga útil**, muestra `BookDetail`, el campo `query` y `variables` con `id: "orgullo-y-prejuicio"`. Después, en **Response**, señala `data.book`.

**Decir**

> Al abrir el libro se envía una consulta GraphQL llamada BookDetail. El identificador indica qué libro se necesita, y la respuesta trae su información y sus préstamos activos.

### 5.4 GraphQL: abrir un usuario

**Mostrar**

1. En la ficha del libro, baja a **¿Quién está leyendo este libro?** y abre **Camila Rojas**.
2. En **Red**, selecciona la nueva fila **graphql**, la última con estado **200**.
3. En **Payload**, muestra `UserDetail` y `id: "u1"`. En **Response**, señala `data.user` y `loans`.
4. Cierra las herramientas con **⌘ + ⌥ + I** antes de pasar al editor.

**Decir**

> Al abrir a Camila se envía UserDetail para consultar su perfil y sus préstamos. Las dos consultas usan la misma dirección GraphQL.
>
> MSW proporciona el backend mock. Aunque GraphQL usa POST, estas operaciones solo consultan información.

## 6. Explicar el código · 3 a 4 minutos

### 6.1 Navegación

**Mostrar**

1. En `src/App.jsx`, busca `Routes` y señala las rutas de catálogo, libro y usuario.
2. En `src/bootstrap.jsx`, señala `worker.start`, `Provider` y `HashRouter`.

**Decir**

> React Router conecta las páginas. Al iniciar, la aplicación activa MSW y monta React. Provider conecta Redux, y HashRouter permite navegar y recargar las rutas.

### 6.2 Filtros con Redux

**Mostrar**

1. En `src/state/store.js`, señala el género, la búsqueda y la disponibilidad.
2. En `src/state/selectors.js`, busca `selectBookGroups` y señala `matches.slice(0, 10)`.

**Decir**

> Redux guarda los filtros para conservarlos al cambiar de página. El selector aplica esos filtros y después limita los resultados a diez libros por género.

### 6.3 Tarjetas y estilos

**Mostrar**

1. Abre `src/components/BookCard.jsx` y señala el título, autor, ISBN y las copias.
2. En `src/pages/Catalog.jsx`, señala el uso de `BookCard` y una clase de Tailwind como `xl:grid-cols-3`.
3. En `vite.config.js`, señala el plugin de Tailwind. En `src/styles/global.css`, muestra su importación.

**Decir**

> BookCard permite reutilizar la misma tarjeta para cada libro. Tailwind organiza la distribución y la adaptación a distintos tamaños. El CSS propio define la apariencia de la biblioteca.

### 6.4 Servicios y datos

**Mostrar**

1. En `src/services/api.js`, busca `getCatalog`, `BOOK_QUERY` y `USER_QUERY`.
2. En `src/mocks/handlers.js`, señala `http.get` y `http.post`. En `src/mocks/schema.js`, muestra el esquema GraphQL.
3. En `src/mocks/library.js`, busca `bookSummary` y señala el cálculo de copias.

**Decir**

> Los servicios envían las peticiones REST y GraphQL que vimos en Red. MSW las atiende, y el esquema define qué información puede consultar GraphQL.
>
> Las copias disponibles se calculan usando los préstamos activos, para que las cantidades coincidan entre las pantallas.

### 6.5 Respuestas y errores

**Mostrar**

1. En `src/contracts/schemas.js`, señala `catalogSchema` y `bookSchema`.
2. En `src/hooks/useResource.js`, señala los estados de carga y error, y la función de reintento.

**Decir**

> Los contratos comprueban que las respuestas tengan el formato esperado. useResource controla la carga, los errores y el reintento. También cancela una consulta cuando deja de necesitarse.

## 7. Recuperar un error · 30 segundos

**Mostrar**

1. Vuelve al navegador y abre `http://127.0.0.1:5179/?rest=error#/catalogo`.
2. Señala el mensaje y pulsa **Reintentar**. Espera a que aparezcan los libros.
3. Abre `http://127.0.0.1:5179/#/catalogo` para quitar el parámetro de error.

**Decir**

> Este enlace activa un error de prueba en desarrollo. La aplicación muestra el problema y permite reintentar. Al hacerlo, el catálogo vuelve a cargar.

## 8. Vista móvil y teclado · 1 minuto

### 8.1 Mostrar la vista móvil

**Mostrar**

1. Abre las herramientas con **⌘ + ⌥ + I** y activa el botón de teléfono/tablet. Selecciona **Responsive** y escribe **390 × 844**.
2. Entra a **Inicio** y desliza horizontalmente los libros del catálogo.

**Decir**

> La biblioteca también se adapta a móvil. Los libros del inicio se pueden recorrer horizontalmente y los controles siguen accesibles.

### 8.2 Probar el menú y abrir una ficha

**Mostrar**

1. Abre el menú. Pulsa **Tab** para ir al enlace Inicio y **Escape** para cerrar. Señala que el foco vuelve al botón del menú.
2. Abre el menú otra vez, entra a **Catálogo**, busca `orgullo` y abre el libro. Después abre **Camila Rojas**.
3. Señala que las cantidades y fechas caben en pantalla. Desactiva la vista móvil y cierra las herramientas.

**Decir**

> El menú se puede recorrer con el teclado. Escape lo cierra y devuelve el foco al botón. Las fichas del libro y del usuario mantienen sus datos legibles en este tamaño.

## 9. Ejecutar y mostrar las pruebas · 2 a 3 minutos más la espera de ejecución

### 9.1 Mostrar qué se prueba

**Mostrar**

1. En `tests/app.test.jsx`, busca el caso **vincula un libro con sus prestatarios, fechas e historial del usuario**.
2. En `cypress/e2e/recorridos.cy.js`, señala el recorrido **03**. Abre también `cypress/e2e/produccion.cy.js`.

**Decir**

> Jest y React Testing Library comprueban los comportamientos de la aplicación. Cypress realiza recorridos completos en el navegador. Se prueban tanto desarrollo como producción.

### 9.2 Ejecutar la verificación

**Mostrar**

1. En la **terminal A**, donde corre la página, pulsa **Ctrl+C**. Los puertos **5179 y 4189** deben quedar libres.
2. En la **terminal B**, dentro del proyecto, ejecuta el comando de abajo y espera a que termine. El proceso abre y cierra sus propios servidores.

```bash
npm run evidencias
```

**Decir**

> Ahora ejecuto las verificaciones de formato, código y pruebas. El comando también genera los resultados y las coberturas.

### 9.3 Mostrar el resultado de Jest

**Mostrar**

1. Cuando aparezca la salida de Jest, señala las pruebas aprobadas y su tabla de cobertura.
2. Lee los valores de esa ejecución. La pauta exige **más del 70 %** de cobertura.

**Decir**

> Aquí están los resultados de las pruebas unitarias. La cobertura indica cuánto código recorrieron las pruebas. La pauta exige superar el setenta por ciento.

### 9.4 Mostrar el resultado de Cypress

**Mostrar**

1. Deja terminar Cypress. Señala los recorridos aprobados y su tabla de cobertura.
2. Comprueba que supera el **50 %** en líneas, sentencias, ramas y funciones.
3. Al finalizar todo el comando, comprueba en `evidencias/resumen.json` que `ok` sea `true` y que la fecha corresponda a esta ejecución.

**Decir**

> Cypress comprueba los recorridos completos y tiene su propia cobertura. Aquí la pauta exige superar el cincuenta por ciento. Esta medición es independiente de la de Jest.

### 9.5 Abrir el informe

**Mostrar**

1. Cuando las pruebas terminen, ejecuta en la **terminal A**:

```bash
npm start
```

2. En la **terminal B**, ejecuta:

```bash
npm run informes
```

3. Abre `http://127.0.0.1:4188/evidencias/informe.html`. Muestra la fecha, los resultados y las dos tablas de cobertura.

**Decir**

> El informe reúne los resultados y la fecha de ejecución. Desde aquí se puede revisar la cobertura de cada herramienta y abrir su detalle por archivo.

## 10. Documentación y cierre · 45 segundos

**Mostrar**

1. En el material de apoyo, muestra `README.md`, `docs/PAUTA.md` y `docs/RECURSOS.md`.
2. Abre el repositorio público real y señala el código, los recursos, las pruebas y los archivos de instalación.
3. Muestra el PDF de capturas de `semana 9/evidencias/` y el ZIP de `semana 9 - material de apoyo/entrega/`.

**Decir**

> La documentación explica cómo instalar la aplicación y repetir las pruebas. También relaciona el proyecto con la pauta e indica las fuentes de los recursos.
>
> El PDF contiene las capturas y las evidencias. El ZIP reúne el proyecto y su documentación.

### Cierre si GitHub ya está publicado

Úsalo mientras muestras el repositorio público comprobado.

> Este es el repositorio público, con el código y las instrucciones para ejecutar el proyecto.
>
> Con esto termino la presentación de Lecturas para Todos. Muchas gracias.

### Cierre para un ensayo si GitHub sigue pendiente

Este cierre es solo para ensayar; la entrega final exige el repositorio público.

> El proyecto está preparado localmente. Falta completar la publicación del repositorio y la entrega.
>
> Con esto termino el ensayo. Muchas gracias.

## Control antes de entregar el video

- Se escucha tu voz y se leen la página, el código y la terminal.
- Se ven búsquedas, géneros, máximo diez, copias, usuarios y fechas previstas y efectivas.
- Se ven React Router, Redux, Tailwind y el código de las integraciones.
- Se muestran REST y GraphQL: método, estado, consulta, variables y respuesta.
- Se ejecutan Jest/RTL y Cypress y se muestran sus coberturas por separado.
- Solo declaras aprobados los resultados que confirma la ejecución de la grabación. Si falla algo, corrige y repite antes de grabar la versión final.
- Se muestra el repositorio público real. Se comprueban el audio, la imagen y el acceso al video en Kaltura.
- Se revisa en AVA el nombre y formato final: las instrucciones mezclan semana 9 con un HTML llamado Semana1. El [checklist](CHECKLIST_GRABACION_ENTREGA.md) conserva este pendiente.

Los resultados guardados tienen su propia fecha: no los presentes como una ejecución nueva. Playwright es una comprobación adicional y no se vuelve a ejecutar con `npm run evidencias`.

Después de las pruebas, actualiza capturas, informe, PDF y finalmente ZIP siguiendo [ENTREGA.md](ENTREGA.md). No necesitas mostrar esa preparación en el video. Las evidencias permanecen dentro del proyecto.
