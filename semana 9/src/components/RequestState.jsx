import Icon from "./Icon.jsx";
export default function RequestState({ resource, children }) {
  if (resource.loading)
    return (
      <div className="request-state" role="status">
        <span className="loading-dot" />
        <h2>Un momento, estamos buscando…</h2>
        <p>Preparando la información de la biblioteca.</p>
      </div>
    );
  if (resource.error)
    return (
      <div className="request-state error-state" role="alert">
        <Icon name="book" />
        <h2>No pudimos cargar la información</h2>
        <p>{resource.error}</p>
        <button className="button button-dark" onClick={resource.retry}>
          Reintentar <Icon name="arrow" />
        </button>
      </div>
    );
  return children;
}
