# Recursos visuales

La composición inicial tomó como referencia [Eginary, Designing Media](https://html.designingmedia.com/eginary/), consultada el 16 de diciembre de 2026. La versión actual desarrolla una identidad editorial propia: papel crema, verde profundo, acentos terracota, títulos en Georgia y portadas reales como elemento principal. No se incluye HTML, CSS, JavaScript, logo ni fotografías de la plantilla comercial.

La fotografía local `public/images/biblioteca.jpg`, utilizada en la composición anterior y conservada entre los recursos, procede de [Unsplash](https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1400&q=85), bajo su [licencia](https://unsplash.com/license). No se atribuye una identidad de autor que no fue verificada.

Las treinta portadas JPG en `public/covers` son imágenes de ediciones reales, consultadas el 16 de diciembre de 2026. Veintinueve proceden de [Open Library](https://openlibrary.org/) mediante su [API de cubiertas](https://openlibrary.org/dev/docs/api/covers). La cubierta de _Desolación_, tercera edición de Nascimento (1926), procede de [Memoria Chilena, Biblioteca Nacional de Chile](https://www.memoriachilena.gob.cl/602/w3-article-76715.html).

Se conservan localmente para que las vistas funcionen sin depender de un servidor de imágenes externo. [PORTADAS.json](PORTADAS.json) registra para cada libro la edición de origen, la URL de la imagen, sus dimensiones y su suma SHA-256. Las cubiertas pertenecen a sus respectivos titulares; no son diseños propios del proyecto.

Las imágenes se seleccionaron por título y autor y se revisaron visualmente. Descripciones, copias, páginas e ISBN siguen siendo datos del ejercicio; no describen necesariamente las ediciones fotografiadas. Los ISBN no identifican inventario bibliográfico real.

La interfaz utiliza DM Sans, distribuida localmente con su licencia conservada en `public/fonts/licenses/DM-Sans-OFL`. Los iconos y la marca son SVG propios. El nombre de la biblioteca proviene del caso de evaluación.

Los archivos originales de licencia `.txt` se archivaron en `archivo/licencias_originales/`. Las fuentes no utilizadas y la fotografía anterior se conservan en `archivo/recursos_no_usados/`, fuera del proyecto.
