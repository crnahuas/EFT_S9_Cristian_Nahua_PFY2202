import { describe, it, expect, jest } from "@jest/globals";
import { http, HttpResponse } from "msw";
import { server } from "./mocks/server.js";
import {
  getCatalog,
  getBook,
  getUser,
  getUsers,
  BOOK_QUERY,
} from "../src/services/api.js";
import { catalog, findBook, findUser, allUsers } from "../src/mocks/library.js";
import { executeQuery } from "../src/mocks/schema.js";
import {
  bookSummarySchema,
  bookSchema,
  catalogSchema,
  loanSchema,
  userSchema,
} from "../src/contracts/schemas.js";

describe("REST, GraphQL y contrato compartido", () => {
  it("obtiene el catálogo y respeta escenarios vacío y lento", async () => {
    expect(await getCatalog()).toEqual(catalog());
    expect((await getCatalog(null, undefined, "empty")).books).toEqual([]);
    expect((await getCatalog(null, undefined, "slow")).books).toHaveLength(30);
  });
  it("ejecuta GraphQL con las relaciones y las variables enviadas", async () => {
    const seen = jest.fn();
    server.use(
      http.post("*/graphql", async ({ request }) => {
        const body = await request.json();
        seen(body);
        return HttpResponse.json(
          await executeQuery(body.query, body.variables, body.operationName),
        );
      }),
    );
    const book = await getBook("orgullo-y-prejuicio");
    expect(book.activeLoans).toHaveLength(2);
    expect(book.borrowedCopies).toBe(2);
    expect(book.availableCopies).toBe(1);
    expect(seen).toHaveBeenCalledWith({
      query: BOOK_QUERY,
      variables: { id: "orgullo-y-prejuicio" },
      operationName: "BookDetail",
    });
    expect((await getUser("u1")).loans).toHaveLength(4);
    expect(await getUsers()).toHaveLength(8);
    expect(await getBook("no-existe")).toBeNull();
    expect(await getUser("no-existe")).toBeNull();
  });
  it("todos los datos mock cumplen contratos y no descuentan préstamos devueltos", () => {
    expect(catalogSchema.safeParse(catalog()).success).toBe(true);
    for (const book of catalog().books)
      expect(bookSchema.safeParse(findBook(book.id)).success).toBe(true);
    for (const user of allUsers())
      expect(userSchema.safeParse(user).success).toBe(true);
    expect(findBook("jane-eyre").borrowedCopies).toBe(0);
    expect(findUser("u8").loans).toEqual([]);
  });
  it.each([
    { availableCopies: -1 },
    { availableCopies: 99 },
    { isbn: "x" },
    { borrowers: [] },
    { title: "" },
    { totalCopies: 1.5 },
  ])("rechaza datos de libro inválidos: %j", (patch) => {
    expect(
      bookSummarySchema.safeParse({ ...catalog().books[0], ...patch }).success,
    ).toBe(false);
  });
  it("rechaza fechas, relaciones y préstamos incoherentes", () => {
    const loan = findUser("u1").loans[0];
    for (const patch of [
      { borrowedAt: "ayer" },
      { dueAt: "2020-01-01" },
      { returnedAt: "2020-01-01" },
      { returnedAt: "2026-12-10" },
      { status: "returned" },
    ])
      expect(loanSchema.safeParse({ ...loan, ...patch }).success).toBe(false);
    expect(
      userSchema.safeParse({ ...findUser("u1"), id: "otro" }).success,
    ).toBe(false);
    const book = findBook("orgullo-y-prejuicio");
    expect(bookSchema.safeParse({ ...book, activeLoans: [] }).success).toBe(
      false,
    );
    expect(
      bookSchema.safeParse({
        ...book,
        activeLoans: book.activeLoans.map((item) => ({
          ...item,
          book: { ...item.book, id: "otro" },
        })),
      }).success,
    ).toBe(false);
    expect(
      bookSchema.safeParse({
        ...book,
        activeLoans: book.activeLoans.map((item) => ({
          ...item,
          returnedAt: "2026-12-10",
          status: "returned",
        })),
      }).success,
    ).toBe(false);
    expect(
      catalogSchema.safeParse({
        ...catalog(),
        books: [catalog().books[0], catalog().books[0]],
      }).success,
    ).toBe(false);
    expect(catalogSchema.safeParse({ ...catalog(), genres: [] }).success).toBe(
      false,
    );
  });
  it.each([null, {}, { books: [] }])(
    "rechaza REST mal formado: %j",
    async (body) => {
      server.use(http.get("*/api/catalog", () => HttpResponse.json(body)));
      await expect(getCatalog()).rejects.toThrow("datos inválidos");
    },
  );
  it.each([null, {}, { data: {} }, { data: { book: {} } }])(
    "rechaza GraphQL mal formado: %j",
    async (body) => {
      server.use(http.post("*/graphql", () => HttpResponse.json(body)));
      await expect(getBook("orgullo-y-prejuicio")).rejects.toThrow(
        "datos inválidos",
      );
    },
  );
  it("rechaza un listado de usuarios nulo", async () => {
    server.use(
      http.post("*/graphql", () =>
        HttpResponse.json({ data: { users: null } }),
      ),
    );
    await expect(getUsers()).rejects.toThrow("datos inválidos");
  });
  it("maneja HTTP, red, JSON inválido, GraphQL fallido y cancelación", async () => {
    await expect(getCatalog(null, undefined, "error")).rejects.toThrow(
      "servicio no está disponible",
    );
    await expect(getBook("el-principito", undefined, "error")).rejects.toThrow(
      "préstamos",
    );
    server.use(http.get("*/api/catalog", () => HttpResponse.error()));
    await expect(getCatalog()).rejects.toThrow();
    server.use(http.get("*/api/catalog", () => new HttpResponse("no-json")));
    await expect(getCatalog()).rejects.toThrow();
    const controller = new AbortController();
    controller.abort();
    await expect(getCatalog(null, controller.signal)).rejects.toMatchObject({
      name: "AbortError",
    });
  });
  it("el esquema valida campos y variables", async () => {
    expect((await executeQuery("{ noExiste }")).errors).toHaveLength(1);
    expect(
      (await executeQuery(BOOK_QUERY, {}, "BookDetail")).errors,
    ).toHaveLength(1);
  });
});
