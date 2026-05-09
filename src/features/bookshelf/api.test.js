import {
    createBookshelf,
    fetchBookshelfs,
    updateBookshelf,
    deleteBookshelf,
    getBookshelfById,
} from "./api";

beforeEach(() => {
    localStorage.clear();
});

describe("Bookshelf API", () => {
    test("Create Bookshelf", () => {
        const bookshelf = createBookshelf({ title: "Test", author: "Test", genre: "Test", status: "Test" });
       
        expect(bookshelf).toHaveProperty("id");
        expect(bookshelf.title).toBe("Test");
        expect(bookshelf.author).toBe("Test");
        expect(bookshelf.genre).toBe("Test");
        expect(bookshelf.status).toBe("Test");
    });

    test("Fetch Bookshelfs", () => {
        createBookshelf({ title: "The Adventure of Little Boy", author: "Endou Tetsu", genre: "Fantasy", status: "Reading" });
    
        const bookshelfs = fetchBookshelfs();
        expect(bookshelfs).toHaveLength(1);
    });

    test("Update Bookshelf", () => {
        const bookshelf = createBookshelf({ title: "Test", author: "Test", genre: "Test", status: "Test" });

        const updated = updateBookshelf(bookshelf.id, { title: "Updated", author: "Updated", genre: "Updated", status: "Updated" });
        expect(updated.id).toBe(bookshelf.id);
        expect(updated.title).toBe("Updated");
        expect(updated.author).toBe("Updated");
        expect(updated.genre).toBe("Updated");
        expect(updated.status).toBe("Updated");
    });

    test("Delete Bookshelf", () => {
        const bookshelf = createBookshelf({ title: "Test", author: "Test", genre: "Test", status: "Test" });

        deleteBookshelf(bookshelf.id);

        const bookshelfs = fetchBookshelfs();
        expect(bookshelfs).toHaveLength(0);
    });

    test("Find Bookshelf By Id", () => {
        const bookshelf = createBookshelf({ title: "Test", author: "Test", genre: "Test", status: "Test" });

        const found = getBookshelfById(bookshelf.id);
        expect(found.id).toBe(bookshelf.id);
        expect(found.title).toBe("Test");
        expect(found.author).toBe("Test");
    });

    test("fails validation when creating bookshelf with missing fields (zod)", () => {
        expect(() => createBookshelf({ title: "Test" })).toThrow();
    });
});