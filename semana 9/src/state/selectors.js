import { normalize } from "../utils/scenarios.js";
export function selectBookGroups(data, filters) {
  if (!data) return [];
  const search = normalize(filters.search.trim());
  return data.genres
    .filter((genre) => filters.genre === "todos" || filters.genre === genre.id)
    .map((genre) => {
      const matches = data.books.filter(
        (book) =>
          book.genreId === genre.id &&
          (filters.availability === "all" || book.availableCopies > 0) &&
          normalize(`${book.title} ${book.author} ${book.isbn}`).includes(
            search,
          ),
      );
      return { ...genre, total: matches.length, books: matches.slice(0, 10) };
    })
    .filter((group) => group.books.length);
}
export function selectLoanGroups(loans) {
  const active = loans
    .filter((loan) => loan.returnedAt === null)
    .sort((a, b) => a.dueAt.localeCompare(b.dueAt));
  const returned = loans
    .filter((loan) => loan.returnedAt !== null)
    .sort((a, b) => b.returnedAt.localeCompare(a.returnedAt));
  return { active, returned };
}
