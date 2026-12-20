import { render } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router";
import App from "../../src/App.jsx";
import { createAppStore } from "../../src/state/store.js";
export function renderApp(route = "/", store = createAppStore()) {
  return {
    store,
    ...render(
      <Provider store={store}>
        <MemoryRouter initialEntries={[route]}>
          <App />
        </MemoryRouter>
      </Provider>,
    ),
  };
}
