import { z } from "zod";
const text = z.string().trim().min(1);
const count = z.number().int().nonnegative();
const personSchema = z.object({ id: text, name: text });
export const bookSummarySchema = z
  .object({
    id: text,
    title: text,
    author: text,
    isbn: z.string().regex(/^\d{13}$/),
    genreId: text,
    genre: text,
    description: text,
    year: z.number().int().positive(),
    pages: z.number().int().positive(),
    cover: z.string().regex(/^covers\/[a-z0-9-]+\.(?:jpg|png|webp|svg)$/),
    totalCopies: count,
    borrowedCopies: count,
    availableCopies: count,
    borrowers: z.array(personSchema),
  })
  .refine(
    (book) =>
      book.borrowedCopies + book.availableCopies === book.totalCopies &&
      book.borrowers.length === book.borrowedCopies,
    "Disponibilidad incoherente",
  );
export const loanSchema = z
  .object({
    id: text,
    borrowedAt: z.iso.date(),
    dueAt: z.iso.date(),
    returnedAt: z.iso.date().nullable(),
    status: z.enum(["active", "overdue", "returned"]),
    user: personSchema,
    book: bookSummarySchema,
  })
  .refine(
    (loan) =>
      loan.dueAt >= loan.borrowedAt &&
      (loan.returnedAt === null || loan.returnedAt >= loan.borrowedAt) &&
      (loan.status === "returned") === (loan.returnedAt !== null),
    "Préstamo incoherente",
  );
export const bookSchema = z
  .object({ ...bookSummarySchema.shape, activeLoans: z.array(loanSchema) })
  .refine(
    (book) =>
      bookSummarySchema.safeParse(book).success &&
      book.activeLoans.length === book.borrowedCopies &&
      book.activeLoans.every(
        (loan) => loan.book.id === book.id && loan.returnedAt === null,
      ),
    "Préstamos incoherentes",
  );
export const userSchema = personSchema
  .extend({ joined: z.iso.date(), loans: z.array(loanSchema) })
  .refine(
    (user) => user.loans.every((loan) => loan.user.id === user.id),
    "Usuario incoherente",
  );
export const usersSchema = z.array(userSchema);
export const catalogSchema = z
  .object({
    books: z.array(bookSummarySchema),
    genres: z.array(
      z.object({ id: text, name: text, description: text, number: text }),
    ),
    snapshotDate: z.iso.date(),
    totalUsers: count,
    totalActiveLoans: count,
  })
  .refine(
    (data) =>
      new Set(data.books.map((book) => book.id)).size === data.books.length &&
      data.books.every((book) =>
        data.genres.some((genre) => genre.id === book.genreId),
      ),
    "Catálogo incoherente",
  );
