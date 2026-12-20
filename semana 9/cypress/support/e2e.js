import "@testing-library/cypress/add-commands";
import "./commands.js";
afterEach(function () {
  cy.window({ log: false }).then((win) => {
    if (win.__coverage__)
      cy.task("coverage:merge", win.__coverage__, { log: false });
  });
  const name = this.currentTest.title.replace(/[^\p{L}\p{N}-]+/gu, "-");
  cy.screenshot(`${name}-aplicacion`, { capture: "fullPage", overwrite: true });
  cy.screenshot(`${name}-runner`, { capture: "runner", overwrite: true });
});
