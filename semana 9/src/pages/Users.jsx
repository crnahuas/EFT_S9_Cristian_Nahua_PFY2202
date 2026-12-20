import { useState } from "react";
import { Link } from "react-router";
import { getUsers } from "../services/api.js";
import { useResource } from "../hooks/useResource.js";
import { developmentScenario, normalize } from "../utils/scenarios.js";
import { selectLoanGroups } from "../state/selectors.js";
import RequestState from "../components/RequestState.jsx";
import PageHeading from "../components/PageHeading.jsx";
import Icon from "../components/Icon.jsx";
export default function Users() {
  const resource = useResource(getUsers, null, developmentScenario("gql"));
  const [search, setSearch] = useState("");
  const filtered = (resource.data || []).filter((user) =>
    normalize(user.name).includes(normalize(search.trim())),
  );
  return (
    <>
      <PageHeading eyebrow="Comunidad lectora" title="Comunidad lectora">
        Consulta las personas registradas y sus préstamos.
      </PageHeading>
      <div className="container section-space">
        <RequestState resource={resource}>
          <div className="section-heading">
            <div>
              <h2>Personas lectoras</h2>
            </div>
            <label className="search-field">
              <Icon name="search" />
              <span className="sr-only">Buscar persona lectora</span>
              <input
                type="search"
                placeholder="Buscar por nombre…"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </label>
          </div>
          <p role="status" className="mb-6 text-sm text-slate-600">
            {filtered.length}{" "}
            {filtered.length === 1
              ? "persona encontrada"
              : "personas encontradas"}
          </p>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((user) => {
              const groups = selectLoanGroups(user.loans);
              return (
                <article className="reader-card" key={user.id}>
                  <div className="reader-card-top">
                    <span className="user-avatar">
                      {user.name
                        .split(" ")
                        .map((word) => word[0])
                        .join("")}
                    </span>
                  </div>
                  <h3>{user.name}</h3>
                  <p>
                    {groups.active.length} préstamos activos <span>·</span>{" "}
                    {groups.returned.length} devueltos
                  </p>
                  <Link className="text-link" to={`/usuarios/${user.id}`}>
                    Ver libros y fechas <Icon name="arrow" />
                  </Link>
                </article>
              );
            })}
          </div>
          {!filtered.length && (
            <div className="request-state">
              <h2>No encontramos personas con ese nombre</h2>
              <button
                className="button button-dark"
                onClick={() => setSearch("")}
              >
                Limpiar búsqueda
              </button>
            </div>
          )}
        </RequestState>
      </div>
    </>
  );
}
