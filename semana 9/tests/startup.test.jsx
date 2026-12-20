import {
  beforeEach,
  afterEach,
  describe,
  it,
  expect,
  jest,
} from "@jest/globals";
import { screen, waitFor } from "@testing-library/react";
import { createRoot } from "react-dom/client";
import { worker } from "../src/mocks/browser.js";
import { start, showStartupError } from "../src/bootstrap.jsx";
import { handlers } from "../src/mocks/handlers.js";

jest.mock("react-dom/client", () => ({ createRoot: jest.fn() }));
jest.mock("msw/browser", () => ({
  setupWorker: jest.fn((...handlers) => ({ start: jest.fn(), handlers })),
}));
let render;
beforeEach(() => {
  document.body.innerHTML = '<div id="root"></div>';
  render = jest.fn();
  createRoot.mockReturnValue({ render });
  worker.start.mockResolvedValue(undefined);
});
afterEach(() => document.body.replaceChildren());
describe("Inicio y Service Worker", () => {
  it("importa el arranque sin iniciar MSW y configura los handlers compartidos", () => {
    expect(worker.start).not.toHaveBeenCalled();
    expect(worker.handlers).toEqual(handlers);
  });
  it("espera a MSW antes de renderizar React", async () => {
    let ready;
    worker.start.mockImplementation(
      () =>
        new Promise((resolve) => {
          ready = resolve;
        }),
    );
    const pending = start();
    await waitFor(() =>
      expect(worker.start).toHaveBeenCalledWith(
        expect.objectContaining({
          serviceWorker: { url: "/mockServiceWorker.js" },
        }),
      ),
    );
    expect(render).not.toHaveBeenCalled();
    ready();
    await pending;
    expect(render).toHaveBeenCalledTimes(1);
  });
  it("registra el worker bajo el subdirectorio configurado", async () => {
    await start({ baseUrl: "/pulso/" });
    expect(worker.start).toHaveBeenCalledWith(
      expect.objectContaining({
        serviceWorker: { url: "/pulso/mockServiceWorker.js" },
      }),
    );
    expect(render).toHaveBeenCalledTimes(1);
  });
  it("propaga fallos sin montar React para que el llamador decida su recuperación", async () => {
    worker.start.mockRejectedValue(new Error("MSW no disponible"));
    await expect(start()).rejects.toThrow("MSW no disponible");
    expect(render).not.toHaveBeenCalled();
    showStartupError();
    expect(screen.getByRole("alert")).toHaveTextContent(
      "No pudimos iniciar la biblioteca",
    );
    expect(
      screen.getByRole("button", { name: "Volver a cargar" }),
    ).toBeEnabled();
  });
  it("el punto de entrada presenta el error si el registro falla", async () => {
    worker.start.mockRejectedValue(new Error("Registro rechazado"));
    await import("../src/main.jsx");
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "No pudimos iniciar la biblioteca",
    );
    expect(render).not.toHaveBeenCalled();
  });
});
