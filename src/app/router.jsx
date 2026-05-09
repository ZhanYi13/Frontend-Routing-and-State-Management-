import { createBrowserRouter } from "react-router-dom";
import BookshelfList from "../features/bookshelf/BookCollaction";
import BookshelfCreate from "../features/bookshelf/BookshelfCreate";
import BookshelfUpdate from "../features/bookshelf/BookshelfUpdate";
import BookshelfDetail from "../features/bookshelf/BookshelfDetail";
import BookshelfSearch from "../features/bookshelf/BookshelfSearch";

export const router = createBrowserRouter([
    { path: "/", element: <BookshelfList /> },
    { path: "/bookshelf/new", element: <BookshelfCreate /> },
    { path: "/bookshelf/search", element: <BookshelfSearch /> },
    { path: "/bookshelf/:id/edit", element: <BookshelfUpdate /> },
    { path: "/bookshelf/:id", element: <BookshelfDetail /> },
]);

