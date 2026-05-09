describe("Edit Bookshelf", () => {
    beforeEach(() => {
        cy.visit("/bookshelf/new");
        cy.get("input[name='title']").type("Dune");
        cy.get("input[name='author']").type("Frank Herbert");
        cy.get("input[name='genre']").type("Sci-Fi");
        cy.get("select[name='status']").select("available");
        cy.get("button[type='submit']").click();
    });

    it("Berhasil mengupdate buku", () => {
        cy.contains("Edit").first().click();
        cy.get("input[name='title']").clear().type("Dune Updated");
        cy.get("button[type='submit']").click();
        cy.url().should("eq", Cypress.config("baseUrl") + "/");
        cy.contains("Dune Updated").should("be.visible");
    });
});