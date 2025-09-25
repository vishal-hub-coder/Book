// src/pages/NonFictionBooks.jsx
import React, { useEffect, useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

const NonFictionBooks = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  // Dummy non-fiction book data
  const dummyBooks = [
    {
      id: 1,
      title: "Sapiens: A Brief History of Humankind",
      author: "Yuval Noah Harari",
      cover:
        "https://covers.openlibrary.org/b/id/8370221-L.jpg",
    },
    {
      id: 2,
      title: "Educated",
      author: "Tara Westover",
      cover:
        "https://covers.openlibrary.org/b/id/9253273-L.jpg",
    },
    {
      id: 3,
      title: "Becoming",
      author: "Michelle Obama",
      cover:
        "https://covers.openlibrary.org/b/id/9256936-L.jpg",
    },
    {
      id: 4,
      title: "Atomic Habits",
      author: "James Clear",
      cover:
        "https://covers.openlibrary.org/b/id/10523380-L.jpg",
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
        Loading Non-Fiction Books...
      </div>
    );
  }

  return (

  <>
  <Header/>
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">📖 Non-Fiction Books</h1>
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
          </div>
        ))}
      </div>
    </div>
    <Footer/>
  </>
  );
};

export default NonFictionBooks;
