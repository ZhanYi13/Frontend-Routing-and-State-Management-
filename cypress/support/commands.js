Cypress.Commands.add("createBookshelf", (title, author, genre, status = "available") => {
    cy.visit("/bookshelf/new");
    cy.get("input[name='title']").type(title);
    cy.get("input[name='author']").type(author);
    cy.get("input[name='genre']").type(genre);
    cy.get("select[name='status']").select(status);
    cy.get("button[type='submit']").click();
});

Cypress.Commands.add("seedBookshelf", (title, author, genre, status = "available") => {
    // Create via UI so the real uuid gets generated
    cy.visit("/bookshelf/new");
    cy.get("input[name='title']").type(title);
    cy.get("input[name='author']").type(author);
    cy.get("input[name='genre']").type(genre);
    cy.get("select[name='status']").select(status);
    cy.get("button[type='submit']").click();
    // Now on /, click Detail to get its ID from the URL
    cy.contains("Detail").first().click();
    cy.url().then((url) => {
        const id = url.split("/bookshelf/")[1];
        cy.wrap(id).as("bookshelfId");
    });
    cy.visit("/");
});