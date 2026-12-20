import { books, users, loans, genres, snapshotDate } from "./data.js";
export function bookSummary(book) {
  const active = loans.filter(
    (loan) => loan.bookId === book.id && !loan.returnedAt,
  );
  return {
    ...book,
    genre: genres.find((genre) => genre.id === book.genreId).name,
    borrowedCopies: active.length,
    availableCopies: book.totalCopies - active.length,
    borrowers: active.map((loan) => {
      const user = users.find((person) => person.id === loan.userId);
      return { id: user.id, name: user.name };
    }),
  };
}
function loanDetail(loan) {
  return {
    ...loan,
    user: users.find((user) => user.id === loan.userId),
    book: bookSummary(books.find((book) => book.id === loan.bookId)),
    status: loan.returnedAt
      ? "returned"
      : loan.dueAt < snapshotDate
        ? "overdue"
        : "active",
  };
}
export function catalog() {
  return {
    books: books.map(bookSummary),
    genres,
    snapshotDate,
    totalUsers: users.length,
    totalActiveLoans: loans.filter((loan) => !loan.returnedAt).length,
  };
}
export function findBook(id) {
  const book = books.find((item) => item.id === id);
  return book
    ? {
        ...bookSummary(book),
        activeLoans: loans
          .filter((loan) => loan.bookId === id && !loan.returnedAt)
          .map(loanDetail),
      }
    : null;
}
export function findUser(id) {
  const user = users.find((item) => item.id === id);
  return user
    ? {
        ...user,
        loans: loans.filter((loan) => loan.userId === id).map(loanDetail),
      }
    : null;
}
export function allUsers() {
  return users.map((user) => findUser(user.id));
}
