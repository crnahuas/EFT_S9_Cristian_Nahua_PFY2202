import { useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  setGenre,
  setSearch,
  setAvailability,
  resetFilters,
} from "../state/store.js";
import { selectBookGroups } from "../state/selectors.js";
import { useResource } from "../hooks/useResource.js";
import { getCatalog } from "../services/api.js";
import { developmentScenario } from "../utils/scenarios.js";
import PageHeading from "../components/PageHeading.jsx";
import RequestState from "../components/RequestState.jsx";
import BookCard from "../components/BookCard.jsx";
import Icon from "../components/Icon.jsx";
export default function Catalog() {
  const resource = useResource(getCatalog, null, developmentScenario("rest"));
  const filters = useSelector((state) => state.filters);
  const dispatch = useDispatch();
  const searchRef = useRef(null);
  const groups = selectBookGroups(resource.data, filters);
  const count = groups.reduce((sum, group) => sum + group.books.length, 0);
  return (
    <>
      <PageHeading eyebrow="Catálogo" title="Catálogo de libros">
        Explora por género, consulta las copias disponibles y conoce quién está
        leyendo cada libro.
      </PageHeading>
      <div className="container section-space">
        <RequestState resource={resource}>
          {resource.data && (
            <div className="catalog-layout">
              <aside className="catalog-sidebar">
                <h2>Géneros literarios</h2>
                <div
                  className="genre-filter"
                  role="group"
                  aria-label="Filtrar por género"
                >
                  <button
                    aria-pressed={filters.genre === "todos"}
                    onClick={() => dispatch(setGenre("todos"))}
                  >
                    Todos los géneros <span>{resource.data.books.length}</span>
                  </button>
                  {resource.data.genres.map((genre) => (
                    <button
                      key={genre.id}
                      aria-label={genre.name}
                      aria-pressed={filters.genre === genre.id}
                      onClick={() => dispatch(setGenre(genre.id))}
                    >
                      {genre.name}
                      <span aria-hidden="true">
                        {
                          resource.data.books.filter(
                            (book) => book.genreId === genre.id,
                          ).length
                        }
                      </span>
                    </button>
                  ))}
                </div>
              </aside>
              <div className="min-w-0">
                <div className="catalog-toolbar">
                  <label className="search-field">
                    <Icon name="search" />
                    <span className="sr-only">
                      Buscar por título, autor o ISBN
                    </span>
                    <input
                      ref={searchRef}
                      type="search"
                      placeholder="Título, autor o ISBN…"
                      value={filters.search}
                      onChange={(event) =>
                        dispatch(setSearch(event.target.value))
                      }
                    />
                  </label>
                  <label className="availability-filter">
                    <span>Disponibilidad</span>
                    <select
                      value={filters.availability}
                      onChange={(event) =>
                        dispatch(setAvailability(event.target.value))
                      }
                    >
                      <option value="available">Con copias disponibles</option>
                      <option value="all">Todos los libros</option>
                    </select>
                  </label>
                </div>
                <div className="catalog-results">
                  <p role="status">
                    <strong>{count}</strong>{" "}
                    {count === 1 ? "libro mostrado" : "libros mostrados"}
                    {filters.genre === "todos"
                      ? " en todos los géneros"
                      : " en el género seleccionado"}
                  </p>
                  <button
                    className="text-link"
                    onClick={() => {
                      dispatch(resetFilters());
                      searchRef.current?.focus();
                    }}
                  >
                    Limpiar filtros <Icon name="close" />
                  </button>
                </div>
                <p className="catalog-help">
                  Hasta 10 libros por género. Busca por título o autor para
                  encontrar otros libros de la colección.
                </p>
                {groups.length ? (
                  groups.map((group) => (
                    <section
                      className="catalog-group"
                      key={group.id}
                      aria-labelledby={`genre-${group.id}`}
                      data-testid="genre-group"
                    >
                      <div className="group-heading">
                        <div>
                          <h2 id={`genre-${group.id}`}>{group.name}</h2>
                        </div>
                        <p>
                          {group.books.length} de {group.total}{" "}
                          {group.total === 1 ? "libro" : "libros"}
                        </p>
                      </div>
                      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                        {group.books.map((book) => (
                          <BookCard book={book} key={book.id} />
                        ))}
                      </div>
                    </section>
                  ))
                ) : (
                  <div className="request-state">
                    <Icon name="search" />
                    <h2>
                      {resource.data.books.length
                        ? "No encontramos libros con esos filtros"
                        : "Aún no hay libros en la colección"}
                    </h2>
                    <p>Prueba con otro género, título o autor.</p>
                    <button
                      className="button button-dark"
                      onClick={() => {
                        dispatch(resetFilters());
                        searchRef.current?.focus();
                      }}
                    >
                      Restablecer búsqueda <Icon name="arrow" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </RequestState>
      </div>
    </>
  );
}
