import { describe, it, expect, jest } from "@jest/globals";
import { screen, renderHook, act, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import { server } from "./mocks/server.js";
import { renderApp } from "./helpers/renderApp.jsx";
import { useResource } from "../src/hooks/useResource.js";
import { developmentScenario } from "../src/utils/scenarios.js";
import { scenario } from "../src/mocks/handlers.js";

describe("Carga, errores, estados vacíos y recuperación", () => {
  it.each([
    ["/catalogo", "rest"],
    ["/libros/orgullo-y-prejuicio", "gql"],
    ["/usuarios", "gql"],
    ["/usuarios/u1", "gql"],
  ])("recupera %s al reintentar", async (route, key) => {
    window.history.replaceState({}, "", `/?${key}=error`);
    const user = userEvent.setup();
    renderApp(route);
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "No pudimos cargar",
    );
    await user.click(screen.getByRole("button", { name: "Reintentar" }));
    await waitFor(() =>
      expect(screen.queryByRole("alert")).not.toBeInTheDocument(),
    );
    await waitFor(() =>
      expect(
        screen.queryByText("Un momento, estamos buscando…"),
      ).not.toBeInTheDocument(),
    );
  });
  it.each(["/", "/catalogo"])(
    "distingue catálogo vacío en %s",
    async (route) => {
      window.history.replaceState({}, "", "/?rest=empty");
      renderApp(route);
      expect(
        await screen.findByText(/Aún no hay libros en la colección/),
      ).toBeInTheDocument();
    },
  );
  it("permite recuperar la portada de inicio después de un error", async () => {
    window.history.replaceState({}, "", "/?rest=error");
    const user = userEvent.setup();
    renderApp();
    await user.click(await screen.findByRole("button", { name: "Reintentar" }));
    expect(await screen.findAllByTestId("book-card")).toHaveLength(6);
  });
  it("muestra carga GraphQL mientras el servicio está pendiente", async () => {
    window.history.replaceState({}, "", "/?gql=slow");
    renderApp("/usuarios");
    expect(
      screen.getByText("Un momento, estamos buscando…"),
    ).toBeInTheDocument();
    await screen.findByRole("heading", { name: "Camila Rojas" });
  });
  it("informa un listado vacío de personas", async () => {
    server.use(
      http.post("*/graphql", () => HttpResponse.json({ data: { users: [] } })),
    );
    renderApp("/usuarios");
    expect(
      await screen.findByText("No encontramos personas con ese nombre"),
    ).toBeInTheDocument();
  });
  it("producción ignora los escenarios de las páginas y los handlers", () => {
    const original = process.env.NODE_ENV;
    process.env.NODE_ENV = "production";
    try {
      window.history.replaceState({}, "", "/?rest=error");
      expect(developmentScenario("rest")).toBeNull();
      expect(
        scenario(new Request("http://localhost/api/catalog?scenario=error")),
      ).toBeNull();
    } finally {
      process.env.NODE_ENV = original;
    }
  });
});
describe("Cancelación y respuestas tardías", () => {
  it("conserva el recurso actual cuando una respuesta anterior llega tarde", async () => {
    const pending = [];
    const loader = jest.fn(
      (id, signal) =>
        new Promise((resolve, reject) =>
          pending.push({ id, signal, resolve, reject }),
        ),
    );
    const { result, rerender } = renderHook(
      ({ id }) => useResource(loader, id),
      { initialProps: { id: "anterior" } },
    );
    await waitFor(() => expect(pending).toHaveLength(1));
    rerender({ id: "actual" });
    await waitFor(() => expect(pending).toHaveLength(2));
    expect(pending[0].signal.aborted).toBe(true);
    await act(async () => pending[1].resolve("actual"));
    await act(async () => pending[0].resolve("viejo"));
    expect(result.current.data).toBe("actual");
  });
  it("ignora el rechazo de una petición desmontada", async () => {
    let reject;
    const loader = () =>
      new Promise((_resolve, fail) => {
        reject = fail;
      });
    const { unmount } = renderHook(() => useResource(loader));
    await waitFor(() => expect(reject).toBeDefined());
    unmount();
    await act(async () => reject(new Error("Cancelada")));
  });
});
