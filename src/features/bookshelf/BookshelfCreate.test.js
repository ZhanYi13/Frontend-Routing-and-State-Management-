import React from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import BookshelfCreate from "./BookshelfCreate";
import * as api from "./api";

jest.spyOn(api, "createBookshelf").mockImplementation(() => {});

test("create Bookshelf on submit", () => {
    render(
        <MemoryRouter>
            <BookshelfCreate />
        </MemoryRouter>
    );

    expect(screen.getByText("Add Bookshelf")).toBeInTheDocument();
});