describe("Delete Bookshelf", () => {
    beforeEach(() => {
        cy.visit("/bookshelf/new");
        cy.get("input[name='title']").type("Dune");
        cy.get("input[name='author']").type("Frank Herbert");
        cy.get("input[name='genre']").type("Sci-Fi");
        cy.get("select[name='status']").select("available");
        cy.get("button[type='submit']").click();
    });

    it("Berhasil menghapus buku", () => {
        cy.contains("Detail").first().click();
        cy.contains("Delete").click();
        cy.url().should("eq", Cypress.config("baseUrl") + "/");
        cy.contains("Dune").should("not.exist");
    });
});