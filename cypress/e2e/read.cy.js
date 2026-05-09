describe("Read Bookshelf", () => {
    it("Menampilkan halaman koleksi buku", () => {
        cy.visit("/");
        cy.contains("Bookshelf Collection").should("be.visible");
    });

    it("Menampilkan pesan kosong jika belum ada buku", () => {
        cy.visit("/");
        cy.contains("Belum ada buku. Tambahkan yang baru!").should("be.visible");
    });
});