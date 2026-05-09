import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getBookshelfById, updateBookshelf } from "./api";

export default function BookshelfUpdate() {
    const { id } = useParams();
    const navigate = useNavigate();
    const bookshelf = getBookshelfById(id);

    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);

        updateBookshelf(id, {
            title: formData.get("title"),
            author: formData.get("author"),
            genre: formData.get("genre"),
            status: formData.get("status"),
        });
        navigate("/");
    };

    return (
        <div className="max-w-md mx-auto mt-10 p-6">
            <h1 className="text-2xl font-bold mb-4">Update Bookshelf</h1>
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="title">Title</label>
                    <input
                        type="text"
                        id="title"
                        name="title"
                        defaultValue={bookshelf.title}
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    style={{ marginLeft: "8px" }}
                    />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="author">Author</label>
                    <input
                        type="text"
                        id="author"
                        name="author"
                        defaultValue={bookshelf.author}
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    style={{ marginLeft: "8px" }}
                    />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="genre">Genre</label>
                    <input
                        type="text"
                        id="genre"
                        name="genre"
                        defaultValue={bookshelf.genre}
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    style={{ marginLeft: "8px" }}
                    />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="status">Status</label>
                    <select
                        id="status"
                        name="status"
                        defaultValue={bookshelf.status}
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    style={{ marginLeft: "8px" }}
                    >
                        <option value="available">Available</option>
                        <option value="borrowed">Borrowed</option>
                    </select>
                </div>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                    Update
                </button>
            </form>
        </div>
    );
}