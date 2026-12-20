Cypress.Commands.add("abrirCatalogo", () => {
  cy.visit("/#/catalogo");
  cy.findAllByTestId("book-card").should("have.length.at.least", 1);
});
Cypress.Commands.add("buscarLibro", (query) => {
  cy.findByRole("searchbox", {
    name: "Buscar por título, autor o ISBN",
  }).clear();
  cy.findByRole("searchbox", { name: "Buscar por título, autor o ISBN" }).type(
    query,
  );
});
Cypress.Commands.add("comprobarSinDesbordamiento", (width) => {
  cy.document().then((doc) =>
    expect(doc.documentElement.scrollWidth).to.be.at.most(width),
  );
});
