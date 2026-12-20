import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { HashRouter } from "react-router";
import { createAppStore } from "./state/store.js";
import App from "./App.jsx";
import "./styles/global.css";
export async function start({ baseUrl = import.meta.env.BASE_URL } = {}) {
  const { worker } = await import("./mocks/browser.js");
  await worker.start({
    onUnhandledRequest: "bypass",
    serviceWorker: { url: `${baseUrl}mockServiceWorker.js` },
  });
  createRoot(document.getElementById("root")).render(
    <StrictMode>
      <Provider store={createAppStore()}>
        <HashRouter>
          <App />
        </HashRouter>
      </Provider>
    </StrictMode>,
  );
}
export function showStartupError() {
  const root = document.getElementById("root");
  const message = document.createElement("p");
  message.setAttribute("role", "alert");
  message.textContent =
    "No pudimos iniciar la biblioteca. Vuelve a cargar la página para reintentar.";
  const retry = document.createElement("button");
  retry.textContent = "Volver a cargar";
  retry.addEventListener("click", () => window.location.reload());
  root.className = "startup-error";
  root.replaceChildren(message, retry);
}
