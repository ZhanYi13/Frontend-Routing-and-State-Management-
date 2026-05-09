import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import BookshelfUpdate from "./BookshelfUpdate";
import * as api from "./api";

const mockId = "test-id";

jest.spyOn(api, "updateBookshelf").mockImplementation(() => {});
jest.spyOn(api, "getBookshelfById").mockReturnValue({
    id: mockId,
    title: "Test Title",
    author: "Test Author",
    genre: "Test Genre",
    status: "available",
});

function renderWithRouter() {
    return render(
        <MemoryRouter initialEntries={[`/bookshelf/${mockId}/update`]}>
            <Routes>
                <Route path="/bookshelf/:id/update" element={<BookshelfUpdate />} />
                <Route path="/" element={<div>Home</div>} />
            </Routes>
        </MemoryRouter>
    );
}

describe("BookshelfUpdate", () => {
    test("Renders the update form", () => {
        renderWithRouter();
        expect(screen.getByDisplayValue("Test Title")).toBeInTheDocument();
        expect(screen.getByDisplayValue("Test Author")).toBeInTheDocument();
        expect(screen.getByDisplayValue("Test Genre")).toBeInTheDocument();
    });

    test("Updates bookshelf on submit", () => {
        renderWithRouter();
        fireEvent.click(screen.getByText("Update"));
        expect(api.updateBookshelf).toHaveBeenCalled();
    });
});