import { buildSchema, graphql } from "graphql";
import { findBook, findUser, allUsers } from "./library.js";
const schema = buildSchema(`
 type Borrower { id: ID!, name: String! }
 type Book { id: ID!, title: String!, author: String!, isbn: String!, genreId: ID!, genre: String!, description: String!, year: Int!, pages: Int!, cover: String!, totalCopies: Int!, borrowedCopies: Int!, availableCopies: Int!, borrowers: [Borrower!]!, activeLoans: [Loan!] }
 type User { id: ID!, name: String!, joined: String!, loans: [Loan!]! }
 type Loan { id: ID!, borrowedAt: String!, dueAt: String!, returnedAt: String, status: String!, user: Borrower!, book: Book! }
 type Query { book(id: ID!): Book, user(id: ID!): User, users: [User!]! }
`);
export function executeQuery(source, variableValues, operationName) {
  return graphql({
    schema,
    source,
    variableValues,
    operationName,
    rootValue: {
      book: ({ id }) => findBook(id),
      user: ({ id }) => findUser(id),
      users: allUsers,
    },
  });
}
