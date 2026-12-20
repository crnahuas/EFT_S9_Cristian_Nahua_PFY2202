describe("Lecturas para Todos: consultas completas", () => {
  it("01 entra sin login y elige un género desde el inicio", () => {
    cy.visit("/");
    cy.findByRole("heading", { name: /Lecturas para Todos/ }).should(
      "be.visible",
    );
    cy.findByRole("heading", { name: "Explora por género" }).should(
      "be.visible",
    );
    cy.findByRole("link", { name: /Poesía 4 libros/ }).click();
    cy.findByRole("button", { name: "Poesía", exact: true }).should(
      "have.attr",
      "aria-pressed",
      "true",
    );
    cy.findAllByTestId("book-card").should("have.length", 4);
    cy.findByRole("button", { name: /^Todos los géneros/ }).click();
    cy.findAllByTestId("genre-group").each(($group) => {
      cy.wrap($group)
        .find('[data-testid="book-card"]')
        .its("length")
        .should("be.at.most", 10);
    });
  });
  it("02 filtra busca recupera resultados y conserva filtros al volver", () => {
    cy.abrirCatalogo();
    cy.findByRole("button", { name: "Narrativa", exact: true }).click();
    cy.findAllByTestId("book-card").should("have.length", 10);
    cy.findByRole("combobox", { name: "Disponibilidad" }).select("all");
    cy.buscarLibro("metamorfosis");
    cy.findAllByTestId("book-card").should("have.length", 1);
    cy.findByText("Sin copias disponibles").should("be.visible");
    cy.findByRole("link", { name: "Ver libro: La metamorfosis" }).click();
    cy.findByText("Todas las copias están prestadas").should("be.visible");
    cy.findByRole("link", { name: "Volver al catálogo" }).click();
    cy.findByRole("searchbox").should("have.value", "metamorfosis");
    cy.buscarLibro("zzzz");
    cy.findByRole("heading", {
      name: "No encontramos libros con esos filtros",
    }).should("be.visible");
    cy.findByRole("button", { name: "Restablecer búsqueda" }).click();
    cy.findByRole("searchbox").should("be.focused");
    cy.buscarLibro("retrato");
    cy.findByRole("heading", { name: "El retrato de Dorian Gray" }).should(
      "be.visible",
    );
    cy.findByRole("button", { name: "Limpiar filtros" }).click();
  });
  it("03 conecta libro prestatario historial y disponibilidad coherente", () => {
    cy.abrirCatalogo();
    cy.buscarLibro("orgullo");
    cy.findByText("Quién tiene las copias (2)").click();
    cy.findByRole("link", { name: "Camila Rojas" }).should("be.visible");
    cy.findByRole("link", { name: "Ver libro: Orgullo y prejuicio" }).click();
    cy.findByRole("heading", { name: "Orgullo y prejuicio", level: 1 }).should(
      "be.visible",
    );
    cy.findByText("2 préstamos activos").should("be.visible");
    cy.findByRole("link", { name: "Camila Rojas" }).click();
    cy.findByRole("region", { name: "Préstamos activos" })
      .findAllByTestId("loan-row")
      .should("have.length", 3);
    cy.findByRole("region", { name: "Libros devueltos" }).within(() => {
      cy.findByText("Devuelto el").should("be.visible");
      cy.findByText("Devolución prevista").should("be.visible");
      cy.findByRole("link", { name: "Ver libro: Jane Eyre" }).click();
    });
    cy.findByText("Este libro no tiene préstamos activos.").should(
      "be.visible",
    );
    cy.findByRole("link", { name: "Volver al catálogo" }).click();
    cy.findByRole("searchbox").should("have.value", "orgullo");
  });
  it("04 busca personas y distingue préstamo vencido y ausencia de préstamos", () => {
    cy.visit("/#/usuarios");
    cy.findByRole("heading", { name: "Camila Rojas" }).should("be.visible");
    cy.findByRole("searchbox").type("valentina");
    cy.findByRole("link", { name: "Ver libros y fechas" }).click();
    cy.findByText("Plazo vencido").should("be.visible");
    cy.findByText("Aún no hay devoluciones registradas.").should("be.visible");
    cy.findByRole("link", { name: "Ver libro: El principito" }).click();
    cy.findByText("Plazo vencido").should("be.visible");
    cy.visit("/#/usuarios/u8");
    cy.findByText("No tiene préstamos activos.").should("be.visible");
    cy.findByRole("link", { name: "Explorar libros" }).click();
    cy.findAllByTestId("book-card").should("have.length.at.least", 1);
    cy.visit("/#/usuarios");
    cy.findByRole("searchbox").type("xxxx");
    cy.findByRole("button", { name: "Limpiar búsqueda" }).click();
    cy.findByText("8 personas encontradas").should("be.visible");
  });
  it("05 recupera REST y GraphQL después de errores visibles", () => {
    cy.visit("/?rest=error#/catalogo");
    cy.findByRole("alert").should("contain.text", "No pudimos cargar");
    cy.findByRole("button", { name: "Reintentar" }).click();
    cy.findAllByTestId("book-card").should("have.length.at.least", 1);
    cy.visit("/?gql=error#/libros/orgullo-y-prejuicio");
    cy.findByRole("alert").should("be.visible");
    cy.findByRole("button", { name: "Reintentar" }).click();
    cy.findByText("2 préstamos activos").should("be.visible");
  });
  it("06 informa carga catálogo vacío y recursos inexistentes", () => {
    cy.visit("/?rest=slow#/catalogo");
    cy.findByText("Un momento, estamos buscando…").should("be.visible");
    cy.findAllByTestId("book-card").should("have.length.at.least", 1);
    cy.visit("/?rest=empty#/catalogo");
    cy.findByRole("heading", {
      name: "Aún no hay libros en la colección",
    }).should("be.visible");
    cy.visit("/#/libros/no-existe");
    cy.findByRole("heading", { name: "Libro no encontrado" }).should(
      "be.visible",
    );
    cy.visit("/#/usuarios/no-existe");
    cy.findByRole("heading", { name: "Persona no encontrada" }).should(
      "be.visible",
    );
    cy.visit("/#/ruta-inexistente");
    cy.findByRole("link", { name: "Volver al inicio" }).click();
    cy.findByRole("heading", { name: /Lecturas para Todos/ }).should(
      "be.visible",
    );
    cy.findByRole("main").should("be.focused");
  });
  it("07 recorre la consulta en móvil con menú accesible y sin desbordamiento", () => {
    cy.viewport(390, 844);
    cy.visit("/");
    cy.findByRole("heading", { name: /Lecturas para Todos/ }).should(
      "be.visible",
    );
    cy.comprobarSinDesbordamiento(390);
    cy.findByRole("button", { name: "Abrir menú" }).click();
    cy.findByRole("navigation", { name: "Navegación principal" })
      .findByRole("link", { name: "Catálogo", exact: true })
      .click();
    cy.findByRole("button", { name: "Abrir menú" }).should(
      "have.attr",
      "aria-expanded",
      "false",
    );
    cy.buscarLibro("orgullo");
    cy.findByRole("link", { name: "Ver libro: Orgullo y prejuicio" }).click();
    cy.findByText("2 préstamos activos").should("be.visible");
    cy.comprobarSinDesbordamiento(390);
    cy.findByRole("link", { name: "Camila Rojas" }).click();
    cy.findByRole("heading", { name: "Camila Rojas", level: 1 }).should(
      "be.visible",
    );
    cy.comprobarSinDesbordamiento(390);
  });
  it("08 explica la consulta y permite seguir cada paso", () => {
    cy.visit("/#/como-consultar");
    cy.findByRole("heading", {
      name: "Cómo consultar la biblioteca",
    }).should("be.visible");
    cy.findByRole("link", { name: "Consultar libros", exact: true }).click();
    cy.findAllByTestId("book-card").should("have.length.at.least", 1);
    cy.findByRole("navigation", { name: "Navegación principal" })
      .findByRole("link", { name: "Inicio", exact: true })
      .click();
    cy.findByRole("link", { name: "Explorar catálogo", exact: true }).click();
    cy.findAllByTestId("book-card").should("have.length.at.least", 1);
  });
});
