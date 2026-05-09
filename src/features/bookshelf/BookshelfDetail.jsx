import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getBookshelfById, deleteBookshelf } from "./api";
import { Link } from "react-router-dom";

export default function BookshelfDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const bookshelf = getBookshelfById(id);

    const handleDelete = () => {
        deleteBookshelf(id);
        navigate("/");
    };

    return (
        <div className="max-w-md mx-auto mt-10 p-6">
            <h1 className="text-2xl font-bold mb-4">{bookshelf.title}</h1>
            <p className="mb-2"><strong>ID:</strong> {bookshelf.id}</p>
            <p className="mb-2"><strong>Author:</strong> {bookshelf.author}</p>
            <p className="mb-2"><strong>Genre:</strong> {bookshelf.genre}</p>
            <p className="mb-4"><strong>Status:</strong> {bookshelf.status}</p>

            <div className="flex space-x-4">
                <Link
                    to={`/bookshelf/${id}/edit`}
                    className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700"
                >
                    Edit
                </Link>
                <button
                    onClick={handleDelete}
                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                style={{ marginLeft: "8px" }}
                >
                    Delete
                </button>
                <button
                    onClick={() => navigate("/")}
                    className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
                style={{ marginLeft: "8px" }}
                >
                    Back
                </button>
            </div>
        </div>
    );
}