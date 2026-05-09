import React from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import BookCollection from "./BookCollaction";
import * as api from "./api";

jest.spyOn(api, "fetchBookshelfs").mockReturnValue([
    { id: "test-id", title: "Test", status: "test" },
]);

jest.spyOn(api, "updateBookshelf").mockImplementation(() => {});

test("Renders bookshelf details", () => {
    render(
        <MemoryRouter>
            <BookCollection />
        </MemoryRouter>
    );
    expect(screen.getByText("Test")).toBeInTheDocument();
});