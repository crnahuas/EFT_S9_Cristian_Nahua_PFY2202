# Lecturas para Todos

**Aplicación publicada:** [Abrir la biblioteca](https://crnahuas.github.io/EFT_S9_Cristian_Nahua_PFY2202/)  
**Repositorio:** [EFT_S9_Cristian_Nahua_PFY2202](https://github.com/crnahuas/EFT_S9_Cristian_Nahua_PFY2202)

Biblioteca de consulta desarrollada por **Cristián Nahuas** para la EFT de **Desarrollo Frontend II · PFY2202 · Semana 9**.

Permite buscar libros por título, autor o ISBN, filtrar por género y disponibilidad, consultar las copias prestadas y revisar los préstamos e historial de cada persona. Cada género muestra un máximo de diez libros después de aplicar la búsqueda. El alcance es de consulta, con acceso directo.

![Catálogo de Lecturas para Todos](<semana 9/evidencias/capturas/documento-catalogo.png>)

## Ejecutar la aplicación

Requiere **Node.js 24** compatible con `package.json` y npm. Desde la raíz del repositorio:

```bash
cd "semana 9"
npm ci
npm start
```

Abre **http://127.0.0.1:5179/**.

React, React Router, React Redux y Tailwind forman la interfaz. MSW responde a las peticiones REST y GraphQL en el navegador; no se necesita un backend externo.

## Organización

```text
.
├── README.md
├── .github/workflows/verify.yml
├── semana 9/
│   ├── src/                 # Aplicación React
│   ├── public/              # Portadas, fuentes y Service Worker
│   ├── tests/               # Jest, RTL y revisión con Playwright
│   ├── cypress/             # Recorridos completos
│   ├── scripts/             # Verificación, informes y empaquetado
│   ├── evidencias/          # Resultados, capturas y PDF
│   ├── coverage/            # Cobertura de Jest
│   ├── coverage-e2e/        # Cobertura de Cypress
│   └── package.json
└── semana 9 - material de apoyo/
    ├── README.md
    ├── docs/                # Pauta, arquitectura, recursos y guiones
    ├── scripts/             # Generadores de documentos y copia para GitHub
    └── requirements-docs.txt
```

Mantén las dos carpetas al mismo nivel. Los comandos npm se ejecutan dentro de `semana 9/`. La compilación se genera en `semana 9 - material de apoyo/dist/`.

## Pruebas y evidencias

Desde `semana 9/`, detén primero cualquier servidor manual en los puertos **5179 y 4189**. Después ejecuta:

```bash
npx cypress install
npm run evidencias
```

El comando comprueba formato, ESLint, Jest/RTL y Cypress, con coberturas independientes. Inicia y cierra sus propios servidores. Si un puerto está ocupado, se detiene con un mensaje explicativo.

- Jest: la pauta exige más del **70 %** de cobertura.
- Cypress: exige más del **50 %**; se verifican líneas, ramas, funciones y sentencias.
- Los resultados y su fecha están en [resumen.json](<semana 9/evidencias/resumen.json>).
- El [PDF de evidencias](<semana 9/evidencias/Cristian_Nahuas_PFY2202_EFT_Capturas.pdf>) reúne las capturas y las mediciones.

Para abrir los informes HTML localmente:

```bash
npm run informes
```

Visita **http://127.0.0.1:4188/evidencias/informe.html**.

La revisión adicional de navegadores se ejecuta con:

```bash
npx playwright install chromium firefox webkit
npm run build
npm run test:navegadores
```

El flujo de GitHub Actions está preparado para ejecutar las verificaciones y conservar sus informes como artefactos. Su resultado se comprueba en la pestaña **Actions** después de publicar.

## Documentación

- [Guía completa](<semana 9 - material de apoyo/README.md>)
- [Arquitectura e integraciones](<semana 9 - material de apoyo/docs/INTEGRACION.md>)
- [Correspondencia con la pauta](<semana 9 - material de apoyo/docs/PAUTA.md>)
- [Pruebas](<semana 9 - material de apoyo/docs/PRUEBAS.md>)
- [Fuentes de portadas y recursos](<semana 9 - material de apoyo/docs/RECURSOS.md>)
- [Guion de presentación](<semana 9 - material de apoyo/docs/GUION_KALTURA.md>)
- [Entrega y publicación](<semana 9 - material de apoyo/docs/ENTREGA.md>)

Las evidencias forman parte del proyecto. Se incluyen también los diagnósticos anteriores, separados de los resultados vigentes. Las dependencias, cachés, entornos Python, compilaciones y temporales se generan localmente y no se versionan.
