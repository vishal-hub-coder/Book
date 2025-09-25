import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

const Books = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  const isbnKeys = [
    "ISBN:0451526538",
    "ISBN:0201558025",
    "ISBN:9780140328721"
  ];

  useEffect(() => {
    const fetchBookData = async () => {
      try {
        const response = await fetch(
          `https://openlibrary.org/api/books?bibkeys=${isbnKeys.join(",")}&format=json&jscmd=data`
        );
        const data = await response.json();

        const bookArray = Object.values(data).map((book) => ({
          title: book.title,
          cover: book.cover?.medium || "https://via.placeholder.com/150",
          author: book.authors?.[0]?.name || "Unknown",
          pages: book.number_of_pages || "N/A",
          price: (Math.random() * 20 + 5).toFixed(2),
        }));

        setBooks(bookArray);
      } catch (error) {
        console.error("Error fetching books:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBookData();
  }, []);

  return (
    <div>
      <Header />

      <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {loading ? (
          <div className="flex justify-center items-center w-full h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500"></div>
          </div>
        ) : (
          books.map((book, index) => (
            <div
              key={index}
              className="border border-gray-300 rounded shadow-lg bg-white hover:scale-105 transition-transform duration-300"
            >
              <img
                src={book.cover}
                alt={book.title}
                className="w-full h-40 object-cover rounded-t"
              />
              <div className="p-3">
                <h3 className="text-sm font-bold truncate">{book.title}</h3>
                <p className="text-xs text-gray-600 truncate">{book.author}</p>
                <p className="text-xs text-gray-500">Pages: {book.pages}</p>
                <p className="text-blue-600 font-semibold mt-1">
                  ₹{book.price}
                </p>
                <button className="mt-2 w-[80%] mx-auto block bg-pink-500 text-white text-xs py-1.5 rounded-md shadow-sm hover:bg-pink-600 active:bg-pink-700 transition-colors duration-200">
                  Buy
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Books;
