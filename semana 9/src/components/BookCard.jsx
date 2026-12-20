import { Link } from "react-router";
import Icon from "./Icon.jsx";
export default function BookCard({ book }) {
  return (
    <article className="book-card" data-testid="book-card">
      <Link
        to={`/libros/${book.id}`}
        className="book-art"
        aria-label={`Ver libro: ${book.title}`}
      >
        <img
          src={`${import.meta.env.BASE_URL}${book.cover}`}
          alt={`Portada de ${book.title}`}
          loading="lazy"
        />
        <span
          className={`availability ${book.availableCopies ? "" : "unavailable"}`}
        >
          {book.availableCopies ? "Disponible" : "Sin copias disponibles"}
        </span>
      </Link>
      <div className="book-card-body">
        <span className="eyebrow">{book.genre}</span>
        <h3>
          <Link to={`/libros/${book.id}`}>{book.title}</Link>
        </h3>
        <p className="book-author">{book.author}</p>
        <p className="isbn">ISBN {book.isbn}</p>
        <div className="copy-count">
          <span>
            <i
              className={`status-dot ${book.availableCopies ? "" : "muted-dot"}`}
            />
            {book.availableCopies}{" "}
            {book.availableCopies === 1 ? "disponible" : "disponibles"}
          </span>
          <span>
            {book.borrowedCopies}{" "}
            {book.borrowedCopies === 1 ? "prestada" : "prestadas"}
          </span>
        </div>
        <details className="borrower-details">
          <summary>
            {book.borrowers.length
              ? `Quién tiene las copias (${book.borrowers.length})`
              : "Sin préstamos activos"}
            <Icon name="chevron" />
          </summary>
          {book.borrowers.length ? (
            <ul>
              {book.borrowers.map((user) => (
                <li key={user.id}>
                  <Link to={`/usuarios/${user.id}`}>
                    {user.name}
                    <Icon name="arrow" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p>Todas las copias están en la biblioteca.</p>
          )}
        </details>
      </div>
    </article>
  );
}
