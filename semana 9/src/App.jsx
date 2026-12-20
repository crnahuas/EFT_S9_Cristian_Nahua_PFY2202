import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router";
import Icon from "./components/Icon.jsx";
import Home from "./pages/Home.jsx";
import Catalog from "./pages/Catalog.jsx";
import Book from "./pages/Book.jsx";
import Users from "./pages/Users.jsx";
import User from "./pages/User.jsx";
import Guide from "./pages/Guide.jsx";
export default function App() {
  const main = useRef(null);
  const menuToggle = useRef(null);
  const { pathname } = useLocation();
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    main.current.focus();
    window.scrollTo(0, 0);
    document.title = `${pathname.startsWith("/libros/") ? "Detalle del libro" : pathname.startsWith("/usuarios/") ? "Lecturas de la comunidad" : pathname === "/catalogo" ? "Catálogo" : pathname === "/usuarios" ? "Comunidad lectora" : pathname === "/como-consultar" ? "Cómo consultar" : "Biblioteca abierta"} · Lecturas para Todos`;
  }, [pathname]);
  const close = () => setMenu(false);
  return (
    <>
      <a
        className="skip-link"
        href="#contenido"
        onClick={(event) => {
          event.preventDefault();
          main.current.focus();
        }}
      >
        Saltar al contenido
      </a>
      <header className="site-header">
        <div className="container header-inner">
          <Link
            className="brand"
            to="/"
            aria-label="Lecturas para Todos, inicio"
            onClick={close}
          >
            <span className="brand-mark">
              <Icon />
            </span>
            <span>
              lecturas<span className="brand-subtitle">PARA TODOS</span>
            </span>
          </Link>
          <button
            ref={menuToggle}
            className="menu-toggle"
            aria-label={menu ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menu}
            aria-controls="main-navigation"
            onClick={() => setMenu((open) => !open)}
          >
            <Icon name={menu ? "close" : "menu"} />
          </button>
          <nav
            id="main-navigation"
            className={menu ? "main-navigation open" : "main-navigation"}
            aria-label="Navegación principal"
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                close();
                menuToggle.current?.focus();
              }
            }}
          >
            <NavLink end to="/" onClick={close}>
              Inicio
            </NavLink>
            <NavLink to="/catalogo" onClick={close}>
              Catálogo
            </NavLink>
            <NavLink to="/usuarios" onClick={close}>
              Comunidad
            </NavLink>
            <NavLink to="/como-consultar" onClick={close}>
              Cómo consultar
            </NavLink>
          </nav>
        </div>
      </header>
      <main id="contenido" tabIndex={-1} ref={main}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalogo" element={<Catalog />} />
          <Route path="/libros/:id" element={<Book />} />
          <Route path="/usuarios" element={<Users />} />
          <Route path="/usuarios/:id" element={<User />} />
          <Route path="/como-consultar" element={<Guide />} />
          <Route
            path="*"
            element={
              <div className="container request-state not-found">
                <span className="eyebrow">404</span>
                <h1>Página no encontrada</h1>
                <p>Revisa la dirección o vuelve al inicio.</p>
                <Link className="button button-mint" to="/">
                  Volver al inicio <Icon name="arrow" />
                </Link>
              </div>
            }
          />
        </Routes>
      </main>
      <footer className="site-footer">
        <div className="container">
          <div className="footer-top">
            <div>
              <Link className="brand" to="/">
                <span className="brand-mark">
                  <Icon />
                </span>
                <span>
                  lecturas<span className="brand-subtitle">PARA TODOS</span>
                </span>
              </Link>
              <p>Consulta de libros y préstamos.</p>
            </div>
            <div>
              <h2>Explora la biblioteca</h2>
              <Link to="/catalogo">Catálogo de libros</Link>
              <Link to="/usuarios">Comunidad lectora</Link>
              <Link to="/como-consultar">Cómo consultar</Link>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Lecturas para Todos</span>
          </div>
        </div>
      </footer>
    </>
  );
}
