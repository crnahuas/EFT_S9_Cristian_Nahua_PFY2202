import { Link } from "react-router";
import Icon from "./Icon.jsx";
export default function PageHeading({ eyebrow, title, children }) {
  return (
    <header className="page-heading">
      <div className="container">
        <nav aria-label="Ruta de navegación" className="breadcrumbs">
          <Link to="/">Inicio</Link>
          <Icon name="chevron" />
          <span>{eyebrow}</span>
        </nav>

        <h1>{title}</h1>
        {children && <p>{children}</p>}
      </div>
    </header>
  );
}
