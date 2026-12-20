import {
  catalogSchema,
  bookSchema,
  userSchema,
  usersSchema,
} from "../contracts/schemas.js";
const BOOK_FIELDS = `id title author isbn genreId genre description year pages cover totalCopies borrowedCopies availableCopies borrowers { id name }`;
const LOAN_FIELDS = `id borrowedAt dueAt returnedAt status user { id name } book { ${BOOK_FIELDS} }`;
export const BOOK_QUERY = `query BookDetail($id: ID!) { book(id: $id) { ${BOOK_FIELDS} activeLoans { ${LOAN_FIELDS} } } }`;
export const USER_QUERY = `query UserDetail($id: ID!) { user(id: $id) { id name joined loans { ${LOAN_FIELDS} } } }`;
export const USERS_QUERY = `query Readers { users { id name joined loans { ${LOAN_FIELDS} } } }`;
function endpoint(path, scenario) {
  const url = new URL(
    path,
    new URL(import.meta.env.BASE_URL, window.location.href),
  );
  if (scenario) url.searchParams.set("scenario", scenario);
  return url.href;
}
async function request(path, signal, scenario, body) {
  const response = await fetch(endpoint(path, scenario), {
    signal,
    ...(body
      ? {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        }
      : {}),
  });
  if (!response.ok)
    throw new Error("El servicio no está disponible. Inténtalo nuevamente.");
  return response.json();
}
export async function getCatalog(_id, signal, scenario) {
  const data = await request("api/catalog", signal, scenario);
  if (!catalogSchema.safeParse(data).success)
    throw new Error("El catálogo contiene datos inválidos.");
  return data;
}
async function query(query, operationName, key, schema, id, signal, scenario) {
  const result = await request("graphql", signal, scenario, {
    query,
    operationName,
    variables: id ? { id } : {},
  });
  if (result?.errors?.length)
    throw new Error(
      "No pudimos consultar la información de préstamos. Inténtalo nuevamente.",
    );
  const value = result?.data?.[key];
  if (value === null && id) return null;
  if (!schema.safeParse(value).success)
    throw new Error("La respuesta contiene datos inválidos.");
  return value;
}
export const getBook = (id, signal, scenario) =>
  query(BOOK_QUERY, "BookDetail", "book", bookSchema, id, signal, scenario);
export const getUser = (id, signal, scenario) =>
  query(USER_QUERY, "UserDetail", "user", userSchema, id, signal, scenario);
export const getUsers = (_id, signal, scenario) =>
  query(USERS_QUERY, "Readers", "users", usersSchema, null, signal, scenario);
