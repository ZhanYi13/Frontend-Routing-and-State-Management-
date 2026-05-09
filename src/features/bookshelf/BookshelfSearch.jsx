import React, { useState } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import { fetchBookshelfs } from "./api";

export default function BookshelfSearch() {
    const [searchParams, setSearchParams] = useSearchParams();
    const [query, setQuery] = useState(searchParams.get("q") || "");
    const navigate = useNavigate();

    const bookshelfs = fetchBookshelfs();

    const filtered = bookshelfs.filter((b) =>
        b.id.toLowerCase().includes(query.toLowerCase()) ||
        b.title.toLowerCase().includes(query.toLowerCase())
    );

    const handleSearch = (e) => {
        const value = e.target.value;
        setQuery(value);
        setSearchParams({ q: value });
    };

    return (
        <div className="max-w-2xl mx-auto mt-10 p-6">
            <button
                onClick={() => navigate(-1)}
                className="mb-4 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
            >
                ← Back
            </button>

            <h1 className="text-2xl font-bold mb-4"
            style={{ marginBottom: "8px" }}
            >Cari Buku</h1>

            <input
                type="text"
                placeholder="Cari berdasarkan judul atau ID..."
                value={query}
                onChange={handleSearch}
                className="w-full border border-gray-300 rounded-md py-2 px-4 mb-6 focus:outline-none focus:ring-2 focus:ring-blue-500"
                style={{ marginBottom: "8px" }}         
            />

            

            {query !== "" && filtered.length === 0 && (
                <p className="text-gray-500 text-center">Buku tidak ditemukan.</p>
            )}

            <div className="space-y-2">
                {filtered.map((bookshelf) => (
                    <div key={bookshelf.id} className="flex items-center justify-between p-4 bg-white rounded-lg shadow">
                        <div>
                            <p className="font-bold">{bookshelf.title}</p>
                            <p className="text-xs text-gray-400">ID: {bookshelf.id}</p>
                        </div>
                        <Link
                            to={`/bookshelf/${bookshelf.id}`}
                            className="px-3 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
                        >
                            Detail
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}