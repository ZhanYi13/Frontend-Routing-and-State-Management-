const KEY = "Bookshelfs"

export const getBookshelfs = () => {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
};

export const saveBookshelfs = (bookshelfs) => {
    localStorage.setItem (KEY, JSON.stringify(bookshelfs));
};