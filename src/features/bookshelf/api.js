import { getBookshelfs, saveBookshelfs } from '../../lib/storage';
import { v4 as uuidv4 } from 'uuid';
import { createBookshelfSchema, updateBookshelfSchema } from './schema';

export function fetchBookshelfs() {
    return getBookshelfs();
}

export function createBookshelf(data) {
    const parsedData = createBookshelfSchema.parse(data);

    const bookshelfs = getBookshelfs();
    const newBookshelf = { ...parsedData, id: uuidv4() };
    saveBookshelfs([...bookshelfs, newBookshelf]);
    return newBookshelf;
}

export function updateBookshelf(id, data) {
    const parsedData = updateBookshelfSchema.parse(data);

    const bookshelfs = getBookshelfs();
    const bookshelfIndex = bookshelfs.findIndex((bookshelf) => bookshelf.id === id);

    if (bookshelfIndex === -1) {
        throw new Error("Bookshelf not found");
    }

    const updatedBookshelf = { ...bookshelfs[bookshelfIndex], ...parsedData };
    bookshelfs[bookshelfIndex] = updatedBookshelf;
    saveBookshelfs(bookshelfs);
    return updatedBookshelf;
}

export function deleteBookshelf(id) {
    const bookshelfs = getBookshelfs();
    const filteredBookshelfs = bookshelfs.filter((bookshelf) => bookshelf.id !== id);

    if (bookshelfs.length === filteredBookshelfs.length) {
        throw new Error("Bookshelf not found");
    }

    saveBookshelfs(filteredBookshelfs);
    return id;
}

export function getBookshelfById(id) {
    const bookshelfs = getBookshelfs();
    const found = bookshelfs.find((bookshelf) => bookshelf.id === id);

    if (!found) {
        throw new Error("Bookshelf not found");
    }

    return found;
}