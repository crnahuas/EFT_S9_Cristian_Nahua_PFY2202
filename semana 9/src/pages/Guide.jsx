import { Link } from "react-router";
import PageHeading from "../components/PageHeading.jsx";
export default function Guide() {
  return (
    <>
      <PageHeading
        eyebrow="Cómo consultar"
        title="Cómo consultar la biblioteca"
      >
        Búsqueda de libros, disponibilidad y consulta de préstamos.
      </PageHeading>
      <div className="container section-space">
        <ol className="guide-steps">
          {[
            {
              title: "Busca un libro",
              description:
                "Explora el catálogo por género o busca un título, autor o ISBN. Mostramos hasta 10 libros por género; una búsqueda permite encontrar otros títulos de la colección.",
              link: "/catalogo",
              action: "Explorar catálogo",
            },
            {
              title: "Consulta sus copias",
              description:
                "Abre el libro para conocer sus datos, las copias disponibles y las prestadas. También puedes ver quién tiene una copia y su devolución prevista.",
              link: "/catalogo",
              action: "Consultar libros",
            },
            {
              title: "Revisa los préstamos",
              description:
                "Desde el libro puedes abrir el perfil de una persona lectora. Allí encontrarás sus préstamos activos, sus fechas y los libros ya devueltos.",
              link: "/usuarios",
              action: "Ver comunidad",
            },
          ].map((step) => (
            <li className="guide-step" key={step.title}>
              <h2>{step.title}</h2>
              <p>{step.description}</p>
              <Link className="text-link" to={step.link}>
                {step.action}
              </Link>
            </li>
          ))}
        </ol>
        <div className="guide-notes">
          <h2>Antes de empezar</h2>
          <div className="grid gap-7 md:grid-cols-2">
            <div>
              <h3>Una biblioteca de consulta</h3>
              <p>
                No necesitas una cuenta para explorar. Este sitio permite
                consultar información; la solicitud y devolución de libros se
                realiza en la biblioteca.
              </p>
            </div>
            <div>
              <h3>Las fechas, con claridad</h3>
              <p>
                La devolución prevista es el plazo del préstamo. Cuando un libro
                fue devuelto, mostramos también la fecha efectiva. Los préstamos
                devueltos no reducen las copias disponibles.
              </p>
            </div>
            <div>
              <h3>Tu búsqueda se conserva</h3>
              <p>
                Al volver desde un libro, conservamos tus filtros durante la
                navegación. Al recargar se inicia una nueva consulta con los
                filtros originales.
              </p>
            </div>
            <div>
              <h3>Encuentra todos los títulos</h3>
              <p>
                Para incluir títulos sin copias disponibles, selecciona Todos
                los libros en el catálogo. Abre su ficha para consultar los
                préstamos activos y las fechas previstas de devolución.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
