import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import BookshelfSearch from "./BookshelfSearch";
import * as api from "./api";

jest.mock("./api");

beforeEach(() => {
    jest.clearAllMocks();
});

describe("BookshelfSearch Component", () => {

    test("Menampilkan input pencarian", () => {
        api.fetchBookshelfs.mockReturnValue([]);

        render(
            <MemoryRouter initialEntries={["/bookshelf/search"]}>
                <BookshelfSearch />
            </MemoryRouter>
        );

        expect(screen.getByPlaceholderText("Cari berdasarkan judul atau ID...")).toBeInTheDocument();
    });

    test("Menampilkan pesan ketik sesuatu jika query kosong", () => {
        api.fetchBookshelfs.mockReturnValue([]);

        render(
            <MemoryRouter initialEntries={["/bookshelf/search"]}>
                <BookshelfSearch />
            </MemoryRouter>
        );

        expect(screen.getByText("Ketik sesuatu untuk mencari buku...")).toBeInTheDocument();
    });

    test("Menampilkan hasil pencarian berdasarkan judul", () => {
        api.fetchBookshelfs.mockReturnValue([
            { id: "test-id-1", title: "Dune", author: "Frank Herbert", genre: "Sci-Fi", status: "available" },
            { id: "test-id-2", title: "1984", author: "George Orwell", genre: "Dystopia", status: "available" },
        ]);

        render(
            <MemoryRouter initialEntries={["/bookshelf/search"]}>
                <BookshelfSearch />
            </MemoryRouter>
        );

        fireEvent.change(screen.getByPlaceholderText("Cari berdasarkan judul atau ID..."), {
            target: { value: "Dune" },
        });

        expect(screen.getByText("Dune")).toBeInTheDocument();
        expect(screen.queryByText("1984")).not.toBeInTheDocument();
    });

    test("Menampilkan hasil pencarian berdasarkan ID", () => {
        api.fetchBookshelfs.mockReturnValue([
            { id: "test-id-1", title: "Dune", author: "Frank Herbert", genre: "Sci-Fi", status: "available" },
            { id: "test-id-2", title: "1984", author: "George Orwell", genre: "Dystopia", status: "available" },
        ]);

        render(
            <MemoryRouter initialEntries={["/bookshelf/search"]}>
                <BookshelfSearch />
            </MemoryRouter>
        );

        fireEvent.change(screen.getByPlaceholderText("Cari berdasarkan judul atau ID..."), {
            target: { value: "test-id-2" },
        });

        expect(screen.getByText("1984")).toBeInTheDocument();
        expect(screen.queryByText("Dune")).not.toBeInTheDocument();
    });

    test("Menampilkan pesan tidak ditemukan jika hasil kosong", () => {
        api.fetchBookshelfs.mockReturnValue([
            { id: "test-id-1", title: "Dune", author: "Frank Herbert", genre: "Sci-Fi", status: "available" },
        ]);

        render(
            <MemoryRouter initialEntries={["/bookshelf/search"]}>
                <BookshelfSearch />
            </MemoryRouter>
        );

        fireEvent.change(screen.getByPlaceholderText("Cari berdasarkan judul atau ID..."), {
            target: { value: "xyz tidak ada" },
        });

        expect(screen.getByText("Buku tidak ditemukan.")).toBeInTheDocument();
    });

    test("Link Detail mengarah ke halaman detail buku", () => {
        api.fetchBookshelfs.mockReturnValue([
            { id: "test-id-1", title: "Dune", author: "Frank Herbert", genre: "Sci-Fi", status: "available" },
        ]);

        render(
            <MemoryRouter initialEntries={["/bookshelf/search"]}>
                <BookshelfSearch />
            </MemoryRouter>
        );

        fireEvent.change(screen.getByPlaceholderText("Cari berdasarkan judul atau ID..."), {
            target: { value: "Dune" },
        });

        expect(screen.getByText("Detail")).toHaveAttribute("href", "/bookshelf/test-id-1");
    });

});