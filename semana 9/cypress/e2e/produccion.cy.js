describe("Producción sin simulaciones de error", () => {
  it("09 consulta REST y GraphQL ignora escenarios y admite recargas", () => {
    cy.visit(`${Cypress.expose("productionBaseUrl")}/?rest=error&gql=error`);
    cy.findByRole("link", { name: "Explorar catálogo", exact: true }).click();
    cy.findAllByTestId("book-card").should("have.length.at.least", 1);
    cy.buscarLibro("orgullo");
    cy.findByRole("link", { name: "Ver libro: Orgullo y prejuicio" }).click();
    cy.findByText("2 préstamos activos").should("be.visible");
    cy.reload();
    cy.findByRole("heading", { name: "Orgullo y prejuicio", level: 1 }).should(
      "be.visible",
    );
    cy.findByRole("link", { name: "Camila Rojas" }).click();
    cy.findByRole("region", { name: "Préstamos activos" })
      .findAllByTestId("loan-row")
      .should("have.length", 3);
  });
});
