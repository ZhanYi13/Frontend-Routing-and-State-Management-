import React, { useEffect, useState } from "react";
import { fetchBookshelfs, updateBookshelf } from "./api";
import { Link } from "react-router-dom";

export default function BookCollection() {
    const [bookshelfs, setBookshelfs] = useState([]);

    const loadBookshelfs = () => {
        const data = fetchBookshelfs();
        setBookshelfs(data);
    };

    useEffect(() => {
        loadBookshelfs();

        const handleStorageChange = () => loadBookshelfs();
        window.addEventListener("storage", handleStorageChange);

        return () => {
            window.removeEventListener("storage", handleStorageChange);
        };
    }, []);

    const toggleComplete = (e, bookshelf) => {
        e.preventDefault();
        updateBookshelf(bookshelf.id, { completed: !bookshelf.completed });
        loadBookshelfs();
    };

    return (
        <div className="max-w-2xl mx-auto mt-10 p-6">
            <h1 className="text-2xl font-bold mb-4"
            style={{marginBottom: "8px"}}
            >Bookshelf Collection</h1>

            <Link
                to="/bookshelf/new"
                className="inline-block mb-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
                New Book
            </Link>
            <Link
                to="/bookshelf/search"
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                style={{ marginLeft: "8px" }}
            >
                🔍 
            </Link>

            <div className="space-y-2" style={{marginTop: "8px"}}>
                {bookshelfs.length === 0 && (
                    <p className="text-gray-500 text-center py-4">Belum ada buku. Tambahkan yang baru!</p>
                )}
                {bookshelfs.map((bookshelf) => (
                    <div key={bookshelf.id} className="flex items-center justify-between p-4 bg-white rounded-lg shadow">
                        <span className={bookshelf.completed ? "line-through text-gray-500" : "text-gray-800"}>
                            {bookshelf.title}-{bookshelf.status}
                        </span>
                        <div className="flex gap-2">
                          <Link
                        to={`/bookshelf/${bookshelf.id}`}
                        className="px-3 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
                        style={{ marginRight: "8px" }}
                    >
                        Detail
                    </Link>
                    <Link
                        to={`/bookshelf/${bookshelf.id}/edit`}
                        className="px-3 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600"
                        style={{ marginLeft: "8px" }}
                    >
                        Edit
                    </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}