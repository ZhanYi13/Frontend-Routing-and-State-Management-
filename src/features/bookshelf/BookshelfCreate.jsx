import React from "react";
import { useNavigate } from "react-router-dom";
import { createBookshelf } from "./api";

export default function BookshelfCreate() {
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);

        createBookshelf({
            title: formData.get("title"),
            author: formData.get("author"),
            genre: formData.get("genre"),
            status: formData.get("status"),
        });
        navigate("/");
    };

    return (
        <div className="max-w-md mx-auto mt-10 p-6">
            <button
                onClick={() => navigate(-1)}
                className="mb-4 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
            >
                ← Back
            </button>
            
            <h1 className="text-2xl font-bold mb-4"
            style={{ marginBottom: "8px" }}
            >
                Add New Bookshelf</h1>

            <form onSubmit={handleSubmit} className="space-y-4">
                <input
                    name="title"
                    type="text"
                    placeholder="Title"
                    className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                    name="author"
                    type="text"
                    placeholder="Author"
                    className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                    name="genre"
                    type="text"
                    placeholder="Genre"
                    className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <select
                    id="status"
                    name="status"
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                >
                    <option value="available">Available</option>
                    <option value="borrowed">Borrowed</option>
                </select>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                style={{ marginLeft: "10px" }}
                >
                    Add Bookshelf
                </button>
                 <button
                    onClick={() => navigate("/")}
                    className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
                style={{ marginLeft: "8px" }}
                >
                    Back
                </button>
            </form>
        </div>
    );
}