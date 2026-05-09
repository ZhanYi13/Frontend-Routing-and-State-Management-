describe("Search Bookshelf", () => {
    beforeEach(() => {
        cy.createBookshelf("Dune", "Frank Herbert", "Sci-Fi");
        cy.createBookshelf("1984", "George Orwell", "Dystopia");
        cy.visit("/bookshelf/search");
    });

    it("Menampilkan halaman pencarian", () => {
        cy.contains("Cari Buku").should("be.visible");
        cy.get("input[placeholder='Cari berdasarkan judul atau ID...']").should("be.visible");
    });

    it("Menampilkan hasil pencarian berdasarkan judul", () => {
        cy.get("input[placeholder='Cari berdasarkan judul atau ID...']").type("Dune");
        cy.contains("Dune").should("be.visible");
        cy.contains("1984").should("not.exist");
    });

    it("Menampilkan hasil pencarian berdasarkan judul lainnya", () => {
        cy.get("input[placeholder='Cari berdasarkan judul atau ID...']").type("1984");
        cy.contains("1984").should("be.visible");
        cy.contains("Dune").should("not.exist");
    });

    it("Menampilkan pesan tidak ditemukan jika hasil kosong", () => {
        cy.get("input[placeholder='Cari berdasarkan judul atau ID...']").type("xyz tidak ada");
        cy.contains("Buku tidak ditemukan.").should("be.visible");
    });

    it("Link Detail mengarah ke halaman detail buku", () => {
        cy.get("input[placeholder='Cari berdasarkan judul atau ID...']").type("Dune");
        cy.contains("Detail").click();
        cy.url().should("include", "/bookshelf/");
        cy.contains("Dune").should("be.visible");
    });

    it("Tombol Back kembali ke halaman sebelumnya", () => {
        cy.contains("← Back").click();
        cy.url().should("eq", Cypress.config("baseUrl") + "/");
    });
});