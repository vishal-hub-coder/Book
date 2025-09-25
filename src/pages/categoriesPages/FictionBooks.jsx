// src/pages/FictionBooks.jsx
import React, { useEffect, useState } from "react";
import Header from '../../components/Header'
import Footer from '../../components/Footer'

const FictionBooks = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  const dummyBooks = [
    {
      id: 1,
      title: "The Great Gatsby",
      author: "F. Scott Fitzgerald",
      cover:
        "https://covers.openlibrary.org/b/id/8226196-L.jpg",
    },
    {
      id: 2,
      title: "Pride and Prejudice",
      author: "Jane Austen",
      cover:
        "https://covers.openlibrary.org/b/id/8225326-L.jpg",
    },
    {
      id: 3,
      title: "1984",
      author: "George Orwell",
      cover:
        "https://covers.openlibrary.org/b/id/7222246-L.jpg",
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
        Filltering Fiction Books...
      </div>
    );
  }

  return (
    <>
    <Header/>
    <div className="p-6">
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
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
    <Footer/>
    </>
  );
};

export default FictionBooks;
