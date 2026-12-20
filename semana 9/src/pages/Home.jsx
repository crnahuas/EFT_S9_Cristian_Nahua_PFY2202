import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useDispatch } from "react-redux";
import {
  setGenre,
  setSearch,
  setAvailability,
  resetFilters,
} from "../state/store.js";
import { getCatalog } from "../services/api.js";
import { useResource } from "../hooks/useResource.js";
import { developmentScenario } from "../utils/scenarios.js";
import RequestState from "../components/RequestState.jsx";
import BookCard from "../components/BookCard.jsx";
import Icon from "../components/Icon.jsx";

export default function Home() {
  const resource = useResource(getCatalog, null, developmentScenario("rest"));
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [search, setHomeSearch] = useState("");
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <h1>Lecturas para Todos</h1>
            <p>
              Consulta el catálogo, revisa las copias disponibles y los
              préstamos de la biblioteca.
            </p>
            <form
              className="hero-search"
              role="search"
              onSubmit={(event) => {
                event.preventDefault();
                dispatch(resetFilters());
                dispatch(setSearch(search.trim()));
                if (search.trim()) dispatch(setAvailability("all"));
                navigate("/catalogo");
              }}
            >
              <label htmlFor="home-search">Buscar en el catálogo</label>
              <div className="hero-search-field">
                <Icon name="search" />
                <input
                  id="home-search"
                  type="search"
                  placeholder="Título, autor o ISBN…"
                  value={search}
                  onChange={(event) => setHomeSearch(event.target.value)}
                />
                <button className="button button-dark" type="submit">
                  Buscar
                </button>
              </div>
            </form>
            <div className="hero-actions">
              <Link
                className="text-link"
                to="/catalogo"
                onClick={() => dispatch(resetFilters())}
              >
                Explorar catálogo
              </Link>
              <Link className="text-link hero-help" to="/como-consultar">
                Cómo consultar
              </Link>
            </div>
          </div>
          <div className="hero-shelf">
            {resource.data?.books.slice(0, 3).map((book) => (
              <Link
                className="shelf-book"
                key={book.id}
                to={`/libros/${book.id}`}
                aria-label={`Consultar ${book.title}`}
              >
                <div className="shelf-cover">
                  <img
                    src={`${import.meta.env.BASE_URL}${book.cover}`}
                    alt={`Portada de ${book.title}`}
                    loading="eager"
                  />
                </div>
                <span>{book.title}</span>
                <small>{book.author}</small>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <div className="container">
        <RequestState resource={resource}>
          {resource.data && (
            <>
              <section className="section-space">
                <div className="section-heading">
                  <h2>Explora por género</h2>
                </div>
                <div className="genre-links">
                  {resource.data.genres.map((genre) => (
                    <Link
                      className="genre-link"
                      key={genre.id}
                      to="/catalogo"
                      onClick={() => {
                        dispatch(resetFilters());
                        dispatch(setGenre(genre.id));
                      }}
                    >
                      <h3>{genre.name}</h3>
                      <span>
                        {
                          resource.data.books.filter(
                            (book) => book.genreId === genre.id,
                          ).length
                        }{" "}
                        libros
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
              <section className="featured-section section-space">
                <div className="section-heading">
                  <h2>Libros del catálogo</h2>
                  <Link
                    className="text-link"
                    to="/catalogo"
                    onClick={() => dispatch(resetFilters())}
                  >
                    Ver todo el catálogo
                  </Link>
                </div>
                <p className="featured-hint">Desliza para ver más libros</p>
                <div
                  className="featured-grid grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                  role="region"
                  aria-label="Libros destacados"
                  tabIndex={0}
                >
                  {resource.data.books.slice(0, 6).map((book) => (
                    <BookCard key={book.id} book={book} />
                  ))}
                </div>
                {!resource.data.books.length && (
                  <p className="empty-message">
                    Aún no hay libros en la colección.
                  </p>
                )}
              </section>
              <section className="community-link">
                <div>
                  <h2>Comunidad lectora</h2>
                  <p>
                    Consulta los libros prestados y las fechas de devolución de
                    cada persona.
                  </p>
                </div>
                <Link className="text-link" to="/usuarios">
                  Ver comunidad lectora
                </Link>
              </section>
            </>
          )}
        </RequestState>
      </div>
    </>
  );
}
