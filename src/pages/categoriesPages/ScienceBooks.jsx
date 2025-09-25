// src/pages/ScienceBooks.jsx
import React, { useEffect, useState } from "react";
import Footer from "../../components/Footer";
import Header from "../../components/Header";

const ScienceBooks = () => {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);

    // Dummy science book data
    const dummyBooks = [
        {
            id: 1,
            title: "A Brief History of Time",
            author: "Stephen Hawking",
            cover: "https://covers.openlibrary.org/b/id/240726-L.jpg",
        },
        {
            id: 2,
            title: "The Selfish Gene",
            author: "Richard Dawkins",
            cover: "https://covers.openlibrary.org/b/id/8231850-L.jpg",
        },
        {
            id: 3,
            title: "Cosmos",
            author: "Carl Sagan",
            cover: "https://covers.openlibrary.org/b/id/240727-L.jpg",
        },
        {
            id: 4,
            title: "The Gene: An Intimate History",
            author: "Siddhartha Mukherjee",
            cover: "https://covers.openlibrary.org/b/id/11159365-L.jpg",
        },
    ];

    useEffect(() => {
        // Simulate API call
        setTimeout(() => {
            setBooks(dummyBooks);
            setLoading(false);
        }, 1000);
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen text-lg font-semibold">
                Loading Science Books...
            </div>
        );
    }

    return (
        <>
            <Header />
            <div className="p-6">
                <h1 className="text-3xl font-bold mb-6">🔬 Science Books</h1>

                            <div className="mb-8">
                    <iframe
                        width="100%"
                        height="500"
                        src="https://www.youtube.com/embed/31EihlgMUoI"
                        title="Science Documentary"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full max-w-4xl mx-auto rounded-lg shadow-lg"
                    ></iframe>
                </div>


                {/* Books Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {books.map((book) => (
                        <div
                            key={book.id}
                            className="bg-white rounded-lg shadow hover:shadow-lg p-4 transition"
                        >
                            <img
                                src={book.cover}
                                alt={book.title}
                                className="h-60 w-full object-cover rounded"
                            />
                            <h2 className="mt-4 text-xl font-semibold">{book.title}</h2>
                            <p className="text-gray-600">{book.author}</p>
                            <button className="mt-2 w-[80%] mx-auto block bg-pink-500 text-white text-xs py-1.5 rounded-md shadow-sm hover:bg-pink-600 active:bg-pink-700 transition-colors duration-200">Buy</button>
                        </div>
                    ))}
                </div>
            </div>
            <Footer />
        </>
    );
};

export default ScienceBooks;
