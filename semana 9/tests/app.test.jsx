import { describe, it, expect } from "@jest/globals";
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderApp } from "./helpers/renderApp.jsx";
import { setSearch } from "../src/state/store.js";

describe("La biblioteca desde el punto de vista de quien consulta", () => {
  it("busca desde el inicio en toda la colección, incluidos títulos prestados", async () => {
    const user = userEvent.setup();
    const { store } = renderApp();
    await screen.findAllByTestId("book-card");
    await user.type(
      screen.getByRole("searchbox", { name: "Buscar en el catálogo" }),
      "metamorfosis",
    );
    await user.click(screen.getByRole("button", { name: "Buscar" }));
    expect(
      await screen.findByRole("heading", {
        name: "Catálogo de libros",
      }),
    ).toBeInTheDocument();
    expect(await screen.findAllByTestId("book-card")).toHaveLength(1);
    expect(
      screen.getByRole("heading", { name: "La metamorfosis" }),
    ).toBeInTheDocument();
    expect(store.getState().filters).toEqual({
      genre: "todos",
      search: "metamorfosis",
      availability: "all",
    });
  });
  it("presenta la colección, permite elegir un género y entrar sin login", async () => {
    const user = userEvent.setup();
    renderApp();
    expect(
      screen.getByRole("heading", { name: /Lecturas para Todos/ }),
    ).toBeInTheDocument();
    expect(
      await screen.findByRole("heading", {
        name: "Explora por género",
      }),
    ).toBeInTheDocument();
    expect(screen.getAllByTestId("book-card")).toHaveLength(6);
    expect(screen.queryByLabelText(/contraseña/i)).not.toBeInTheDocument();
    await user.click(screen.getByRole("link", { name: /Poesía 4 libros/ }));
    expect(
      await screen.findByRole("button", { name: "Poesía" }),
    ).toHaveAttribute("aria-pressed", "true");
    expect(screen.getAllByTestId("book-card")).toHaveLength(4);
  });
  it("aplica máximo 10 por género, busca sin tildes, permite consultar agotados y conserva filtros al volver", async () => {
    const user = userEvent.setup();
    const { store } = renderApp("/catalogo");
    const groups = await screen.findAllByTestId("genre-group");
    expect(within(groups[0]).getAllByTestId("book-card")).toHaveLength(10);
    expect(within(groups[0]).getByText("10 de 12 libros")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Narrativa" }));
    await user.selectOptions(
      screen.getByRole("combobox", { name: "Disponibilidad" }),
      "all",
    );
    await user.type(
      screen.getByRole("searchbox", {
        name: "Buscar por título, autor o ISBN",
      }),
      "metamorfosis",
    );
    expect(screen.getAllByTestId("book-card")).toHaveLength(1);
    expect(screen.getByText("Sin copias disponibles")).toBeInTheDocument();
    await user.click(
      screen.getByRole("link", { name: "Ver libro: La metamorfosis" }),
    );
    expect(
      await screen.findByRole("heading", { name: "La metamorfosis", level: 1 }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Todas las copias están prestadas"),
    ).toBeInTheDocument();
    await user.click(screen.getByRole("link", { name: "Volver al catálogo" }));
    expect(await screen.findByDisplayValue("metamorfosis")).toBeInTheDocument();
    expect(store.getState().filters).toEqual({
      genre: "narrativa",
      search: "metamorfosis",
      availability: "all",
    });
    await user.click(screen.getByRole("button", { name: "Limpiar filtros" }));
    expect(screen.getByRole("searchbox")).toHaveFocus();
    expect(store.getState().filters).toEqual({
      genre: "todos",
      search: "",
      availability: "available",
    });
  });
  it("recupera una búsqueda sin resultados y permite encontrar un título fuera de los diez iniciales", async () => {
    const user = userEvent.setup();
    renderApp("/catalogo");
    await screen.findAllByTestId("book-card");
    await user.type(screen.getByRole("searchbox"), "zzz");
    expect(
      screen.getByRole("heading", {
        name: "No encontramos libros con esos filtros",
      }),
    ).toBeInTheDocument();
    await user.click(
      screen.getByRole("button", { name: "Restablecer búsqueda" }),
    );
    await user.type(screen.getByRole("searchbox"), "retrato");
    expect(
      screen.getByRole("heading", { name: "El retrato de Dorian Gray" }),
    ).toBeInTheDocument();
  });
  it("vincula un libro con sus prestatarios, fechas e historial del usuario", async () => {
    const user = userEvent.setup();
    renderApp("/libros/orgullo-y-prejuicio");
    expect(
      await screen.findByRole("heading", {
        name: "Orgullo y prejuicio",
        level: 1,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("2 préstamos activos")).toBeInTheDocument();
    expect(screen.getByText("ISBN")).toBeInTheDocument();
    await user.click(screen.getByRole("link", { name: "Camila Rojas" }));
    expect(
      await screen.findByRole("heading", { name: "Camila Rojas", level: 1 }),
    ).toBeInTheDocument();
    const active = screen.getByRole("region", { name: "Préstamos activos" });
    expect(within(active).getAllByTestId("loan-row")).toHaveLength(3);
    const returned = screen.getByRole("region", { name: "Libros devueltos" });
    expect(within(returned).getByText("Jane Eyre")).toBeInTheDocument();
    expect(within(returned).getByText("Devuelto el")).toBeInTheDocument();
    expect(
      within(returned).getByText("Devolución prevista"),
    ).toBeInTheDocument();
    await user.click(
      within(returned).getByRole("link", { name: "Ver libro: Jane Eyre" }),
    );
    expect(
      await screen.findByText("Este libro no tiene préstamos activos."),
    ).toBeInTheDocument();
  });
  it("informa un préstamo vencido sin confundirlo con una devolución", async () => {
    renderApp("/libros/el-principito");
    expect(await screen.findByText("Plazo vencido")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Valentina Soto" }),
    ).toBeInTheDocument();
  });
  it("busca personas sin tildes, limpia resultados vacíos y presenta préstamos vigentes y vencidos", async () => {
    const user = userEvent.setup();
    renderApp("/usuarios");
    expect(
      await screen.findByRole("heading", { name: "Tomás Herrera" }),
    ).toBeInTheDocument();
    const search = screen.getByRole("searchbox");
    await user.type(search, "tomas");
    expect(screen.getByText("1 persona encontrada")).toBeInTheDocument();
    await user.type(search, "xxxx");
    expect(
      screen.getByText("No encontramos personas con ese nombre"),
    ).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Limpiar búsqueda" }));
    await user.type(search, "valentina");
    await user.click(screen.getByRole("link", { name: "Ver libros y fechas" }));
    expect(await screen.findByText("Plazo vencido")).toBeInTheDocument();
    expect(screen.getAllByText("En préstamo")).toHaveLength(1);
    expect(
      screen.getByText("Aún no hay devoluciones registradas."),
    ).toBeInTheDocument();
  });
  it("explica el estado de una persona sin préstamos y enlaza al catálogo", async () => {
    const user = userEvent.setup();
    renderApp("/usuarios/u8");
    expect(
      await screen.findByText("No tiene préstamos activos."),
    ).toBeInTheDocument();
    await user.click(screen.getByRole("link", { name: "Explorar libros" }));
    expect(await screen.findAllByTestId("book-card")).not.toHaveLength(0);
  });
  it.each([
    ["/libros/desconocido", "Libro no encontrado"],
    ["/usuarios/desconocido", "Persona no encontrada"],
    ["/ruta-inexistente", "Página no encontrada"],
  ])("recupera la ruta %s", async (route, title) => {
    const user = userEvent.setup();
    renderApp(route);
    expect(
      await screen.findByRole("heading", { name: title }),
    ).toBeInTheDocument();
    const main = screen.getByRole("main");
    await user.click(within(main).getAllByRole("link").at(-1));
    expect(
      await screen
        .findAllByTestId("book-card")
        .catch(() =>
          screen.findByRole("heading", { name: "Personas lectoras" }),
        ),
    ).toBeDefined();
  });
  it("permite consultar prestatarios desde la tarjeta y presenta el estado sin préstamos", async () => {
    const user = userEvent.setup();
    renderApp();
    await screen.findAllByTestId("book-card");
    const cards = screen.getAllByTestId("book-card");
    await user.click(within(cards[0]).getByText("Quién tiene las copias (2)"));
    expect(
      within(cards[0]).getByRole("link", { name: "Tomás Herrera" }),
    ).toBeVisible();
    await user.click(within(cards[4]).getByText("Sin préstamos activos"));
    expect(
      within(cards[4]).getByText("Todas las copias están en la biblioteca."),
    ).toBeVisible();
    await user.click(
      within(cards[0]).getByRole("link", { name: "Tomás Herrera" }),
    );
    expect(
      await screen.findByRole("heading", { name: "Tomás Herrera", level: 1 }),
    ).toBeInTheDocument();
  });
  it("ofrece ayuda, navegación móvil, escape, foco y acceso directo al contenido", async () => {
    const user = userEvent.setup();
    renderApp("/como-consultar");
    expect(
      screen.getByRole("heading", { name: "Cómo consultar la biblioteca" }),
    ).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Abrir menú" }));
    expect(screen.getByRole("button", { name: "Cerrar menú" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    screen.getByRole("navigation", { name: "Navegación principal" }).focus();
    await user.click(
      within(
        screen.getByRole("navigation", { name: "Navegación principal" }),
      ).getByRole("link", { name: "Catálogo" }),
    );
    expect(screen.getByRole("button", { name: "Abrir menú" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
    await user.click(screen.getByRole("button", { name: "Abrir menú" }));
    await user.tab();
    await user.keyboard("{Escape}");
    expect(screen.getByRole("button", { name: "Abrir menú" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
    await user.click(screen.getByRole("link", { name: "Saltar al contenido" }));
    expect(screen.getByRole("main")).toHaveFocus();
    expect(document.title).toBe("Catálogo · Lecturas para Todos");
  });
  it("los accesos de inicio y catálogo completo reinician filtros anteriores", async () => {
    const user = userEvent.setup();
    const { store } = renderApp();
    store.dispatch(setSearch("anterior"));
    await screen.findByRole("link", { name: "Ver todo el catálogo" });
    await user.click(
      screen.getByRole("link", { name: "Ver todo el catálogo" }),
    );
    expect(store.getState().filters.search).toBe("");
    await user.click(
      within(
        screen.getByRole("navigation", { name: "Navegación principal" }),
      ).getByRole("link", { name: "Inicio", exact: true }),
    );
    await user.click(
      screen.getByRole("link", { name: "Explorar catálogo", exact: true }),
    );
    expect(store.getState().filters.search).toBe("");
  });
});
