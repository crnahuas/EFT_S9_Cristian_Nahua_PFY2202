import { Link, useParams } from "react-router";
import { getBook } from "../services/api.js";
import { useResource } from "../hooks/useResource.js";
import { developmentScenario, dateLabel } from "../utils/scenarios.js";
import RequestState from "../components/RequestState.jsx";
import Icon from "../components/Icon.jsx";
export default function Book() {
  const { id } = useParams();
  const resource = useResource(getBook, id, developmentScenario("gql"));
  const book = resource.data;
  return (
    <div className="container section-space">
      <Link to="/catalogo" className="back-link">
        <Icon name="arrow" />
        Volver al catálogo
      </Link>
      <RequestState resource={resource}>
        {book ? (
          <>
            <section className="book-detail-grid">
              <div className="detail-cover">
                <img
                  src={`${import.meta.env.BASE_URL}${book.cover}`}
                  alt={`Portada de ${book.title}`}
                />
              </div>
              <div className="detail-copy">
                <span className="eyebrow">{book.genre}</span>
                <h1>{book.title}</h1>
                <p className="detail-author">{book.author}</p>
                <p className="book-description">{book.description}</p>
                <dl className="book-facts">
                  <div>
                    <dt>ISBN</dt>
                    <dd>{book.isbn}</dd>
                  </div>
                  <div>
                    <dt>Primera publicación</dt>
                    <dd>{book.year}</dd>
                  </div>
                  <div>
                    <dt>Páginas de esta edición</dt>
                    <dd>{book.pages}</dd>
                  </div>
                </dl>
                <div className="availability-box">
                  <span
                    className={`badge ${book.availableCopies ? "" : "badge-warm"}`}
                  >
                    {book.availableCopies
                      ? "Disponible en biblioteca"
                      : "Todas las copias están prestadas"}
                  </span>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <strong>{book.availableCopies}</strong>
                      <span>
                        {book.availableCopies === 1
                          ? "disponible"
                          : "disponibles"}
                      </span>
                    </div>
                    <div>
                      <strong>{book.borrowedCopies}</strong>
                      <span>
                        {book.borrowedCopies === 1 ? "prestada" : "prestadas"}
                      </span>
                    </div>
                    <div>
                      <strong>{book.totalCopies}</strong>
                      <span>
                        {book.totalCopies === 1
                          ? "copia en total"
                          : "copias en total"}
                      </span>
                    </div>
                  </div>
                  <p>Para solicitar un libro, acércate a la biblioteca.</p>
                </div>
              </div>
            </section>
            <section
              className="section-space"
              aria-labelledby="borrowers-title"
            >
              <div className="section-heading">
                <div>
                  <h2 id="borrowers-title">¿Quién está leyendo este libro?</h2>
                </div>
                <span className="badge">
                  {book.activeLoans.length}{" "}
                  {book.activeLoans.length === 1
                    ? "préstamo activo"
                    : "préstamos activos"}
                </span>
              </div>
              {book.activeLoans.length ? (
                <div className="grid gap-4 md:grid-cols-2">
                  {book.activeLoans.map((loan) => (
                    <article className="borrower-card" key={loan.id}>
                      <span className="user-avatar">
                        {loan.user.name
                          .split(" ")
                          .map((word) => word[0])
                          .join("")}
                      </span>
                      <div>
                        <Link
                          className="borrower-name"
                          to={`/usuarios/${loan.user.id}`}
                        >
                          {loan.user.name}
                          <Icon name="arrow" />
                        </Link>
                        <dl>
                          <div>
                            <dt>Préstamo</dt>
                            <dd>{dateLabel(loan.borrowedAt)}</dd>
                          </div>
                          <div>
                            <dt>Devolución prevista</dt>
                            <dd>{dateLabel(loan.dueAt)}</dd>
                          </div>
                        </dl>
                        <span
                          className={`badge ${loan.status === "overdue" ? "badge-warm" : ""}`}
                        >
                          {loan.status === "overdue"
                            ? "Plazo vencido"
                            : "En préstamo"}
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="soft-panel">
                  <Icon name="check" />
                  <h3>Este libro no tiene préstamos activos.</h3>
                  <p>Sus copias están disponibles para una próxima lectura.</p>
                </div>
              )}
            </section>
          </>
        ) : (
          <div className="request-state">
            <h1>Libro no encontrado</h1>
            <p>El libro que buscas no pertenece a esta colección.</p>
            <Link className="button button-dark" to="/catalogo">
              Explorar catálogo <Icon name="arrow" />
            </Link>
          </div>
        )}
      </RequestState>
    </div>
  );
}
