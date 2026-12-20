import { http, HttpResponse, delay } from "msw";
import { catalog } from "./library.js";
import { executeQuery } from "./schema.js";
export function scenario(request) {
  return import.meta.env.DEV
    ? new URL(request.url).searchParams.get("scenario")
    : null;
}
export const handlers = [
  http.get("*/api/catalog", async ({ request }) => {
    const mode = scenario(request);
    await delay(mode === "slow" ? 900 : 60);
    if (mode === "error")
      return HttpResponse.json(
        { message: "Servicio no disponible" },
        { status: 503 },
      );
    const data = catalog();
    return HttpResponse.json(mode === "empty" ? { ...data, books: [] } : data);
  }),
  http.post("*/graphql", async ({ request }) => {
    const mode = scenario(request);
    await delay(mode === "slow" ? 900 : 60);
    if (mode === "error")
      return HttpResponse.json({
        errors: [{ message: "Consulta no disponible" }],
      });
    const { query, variables, operationName } = await request.json();
    return HttpResponse.json(
      await executeQuery(query, variables, operationName),
    );
  }),
];
