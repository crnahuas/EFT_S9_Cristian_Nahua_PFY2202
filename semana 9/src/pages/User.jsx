import { Link, useParams } from "react-router";
import { getUser } from "../services/api.js";
import { useResource } from "../hooks/useResource.js";
import { developmentScenario, dateLabel } from "../utils/scenarios.js";
import { selectLoanGroups } from "../state/selectors.js";
import RequestState from "../components/RequestState.jsx";
import LoanList from "../components/LoanList.jsx";
import Icon from "../components/Icon.jsx";
export default function User() {
  const { id } = useParams();
  const resource = useResource(getUser, id, developmentScenario("gql"));
  const user = resource.data;
  const groups = selectLoanGroups(user?.loans || []);
  return (
    <div className="container section-space">
      <Link to="/usuarios" className="back-link">
        <Icon name="arrow" />
        Volver a la comunidad
      </Link>
      <RequestState resource={resource}>
        {user ? (
          <>
            <header className="reader-heading">
              <span className="user-avatar large">
                {user.name
                  .split(" ")
                  .map((word) => word[0])
                  .join("")}
              </span>
              <div>
                <h1>{user.name}</h1>
                <p>En la comunidad desde el {dateLabel(user.joined)}</p>
              </div>
              <div className="reader-summary">
                <strong>{groups.active.length}</strong>
                <span>préstamos activos</span>
              </div>
            </header>
            <section className="section-space" aria-labelledby="active-title">
              <div className="section-heading">
                <div>
                  <h2 id="active-title">Préstamos activos</h2>
                </div>
                <span className="badge">{groups.active.length} libros</span>
              </div>
              {groups.active.length ? (
                <LoanList loans={groups.active} />
              ) : (
                <div className="soft-panel">
                  <Icon />
                  <h3>No tiene préstamos activos.</h3>
                  <p>Puedes consultar los libros disponibles en el catálogo.</p>
                  <Link className="text-link" to="/catalogo">
                    Explorar libros <Icon name="arrow" />
                  </Link>
                </div>
              )}
            </section>
            <section className="section-space" aria-labelledby="history-title">
              <div className="section-heading">
                <div>
                  <h2 id="history-title">Libros devueltos</h2>
                </div>
              </div>
              {groups.returned.length ? (
                <LoanList loans={groups.returned} />
              ) : (
                <p className="empty-message">
                  Aún no hay devoluciones registradas.
                </p>
              )}
            </section>
          </>
        ) : (
          <div className="request-state">
            <h1>Persona no encontrada</h1>
            <p>No encontramos ese registro en la comunidad.</p>
            <Link className="button button-dark" to="/usuarios">
              Ver comunidad <Icon name="arrow" />
            </Link>
          </div>
        )}
      </RequestState>
    </div>
  );
}
