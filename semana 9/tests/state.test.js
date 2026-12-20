import { describe, it, expect } from "@jest/globals";
import {
  createAppStore,
  setGenre,
  setSearch,
  setAvailability,
  resetFilters,
} from "../src/state/store.js";
import { selectBookGroups, selectLoanGroups } from "../src/state/selectors.js";
import { catalog, findUser } from "../src/mocks/library.js";

describe("Redux y selectores puros", () => {
  it("aplica acciones consecutivas conservando los otros filtros y aísla cada store", () => {
    const store = createAppStore();
    store.dispatch(setGenre("narrativa"));
    store.dispatch(setSearch("Jane"));
    store.dispatch(setAvailability("all"));
    expect(store.getState().filters).toEqual({
      genre: "narrativa",
      search: "Jane",
      availability: "all",
    });
    expect(createAppStore().getState().filters.search).toBe("");
    store.dispatch(resetFilters());
    expect(store.getState().filters).toEqual({
      genre: "todos",
      search: "",
      availability: "available",
    });
  });
  it("limita cada género a diez sin mutar el catálogo y distingue cantidades de resultados", () => {
    const data = catalog();
    Object.freeze(data.books);
    const filters = createAppStore().getState().filters;
    const groups = selectBookGroups(data, filters);
    expect(groups).toHaveLength(6);
    expect(groups[0].books).toHaveLength(10);
    expect(groups[0].total).toBe(12);
    expect(data.books).toHaveLength(30);
    expect(selectBookGroups(null, filters)).toEqual([]);
    expect(
      selectBookGroups(data, { ...filters, genre: "inexistente" }),
    ).toEqual([]);
  });
  it.each([0, 1, 10, 11])("respeta el límite para %i libros", (count) => {
    const data = catalog();
    const books = data.books
      .filter((book) => book.genreId === "narrativa")
      .slice(0, count)
      .map((book) => ({ ...book, availableCopies: 2 }));
    expect(
      selectBookGroups(
        { ...data, books },
        { genre: "narrativa", search: "", availability: "available" },
      )[0]?.books.length || 0,
    ).toBe(Math.min(count, 10));
  });
  it("encuentra autor e ISBN, busca sin tildes e incluye agotados solo cuando corresponde", () => {
    const data = catalog();
    const filters = {
      genre: "todos",
      search: "kafka",
      availability: "available",
    };
    expect(selectBookGroups(data, filters)).toEqual([]);
    expect(
      selectBookGroups(data, { ...filters, availability: "all" })[0].books[0]
        .title,
    ).toBe("La metamorfosis");
    expect(
      selectBookGroups(data, { ...filters, search: "tolstoi" })[0].books[0]
        .title,
    ).toBe("Ana Karénina");
    expect(
      selectBookGroups(data, { ...filters, search: data.books[0].isbn })[0]
        .books[0].id,
    ).toBe(data.books[0].id);
  });
  it("ordena activos por plazo y devueltos por devolución efectiva sin mutación", () => {
    const source = findUser("u1").loans;
    const loan = source[0];
    const loans = Object.freeze([
      ...source,
      { ...loan, id: "extra", status: "returned", returnedAt: "2026-12-09" },
    ]);
    const groups = selectLoanGroups(loans);
    expect(groups.active.map((item) => item.dueAt)).toEqual([
      "2026-12-22",
      "2026-12-24",
      "2026-12-30",
    ]);
    expect(groups.returned.map((item) => item.returnedAt)).toEqual([
      "2026-12-10",
      "2026-12-09",
    ]);
    expect(loans[0].id).toBe(loan.id);
  });
});
