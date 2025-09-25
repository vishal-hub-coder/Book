// HeroSection.jsx
import React, { useEffect, useState } from "react";
import LeftSlider from "../components/LeftSlider";
import RightSlider from "../components/RightSlider";
import { Link } from "react-router-dom";
import { useStats } from "../context/StatsContext";
import { useCart } from "../context/CartContext";
import BookChatbot from "../components/BookChatbot"; // ⬅ Import chatbot

const HeroSection = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const { incrementBooksSold } = useStats();
  const { addToCart } = useCart();

  const isbns = [
    "0451526538", "0140449132", "0192833987", "0140449264", "0486284735",
    "0142437239", "0141439513", "1503280780", "0140449183", "0486278077",
    "0061120081", "0062315005", "0553386794", "0525566156", "0316769487",
    "1982137274", "1524763136", "0374528373", "0060850523", "0345803485",
    "0143127551", "0316015849", "081298160X", "1451673310", "0143039431",
    "0140177396", "0385472579", "0679783261", "0062024035", "038549081X"
  ];

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const isbnKeys = isbns.map((isbn) => `ISBN:${isbn}`).join(",");
        const res = await fetch(
          `https://openlibrary.org/api/books?bibkeys=${isbnKeys}&format=json&jscmd=data`
        );
        const data = await res.json();

        const bookArray = Object.values(data).map((book) => ({
          title: book.title,
          cover: book.cover?.medium || "https://via.placeholder.com/150",
          authors: book.authors?.map((a) => a.name).join(", ") || "Unknown",
        }));

        setBooks(bookArray);
      } catch (err) {
        console.error("Error fetching books:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  return (
    <div className="flex gap-6 mt-10 px-4 relative">
      {/* Left Slider */}
      <LeftSlider />

      {/* Books Section */}
      <div className="flex flex-wrap justify-start gap-7 flex-1">
        {loading ? (
          <div className="flex justify-center items-center w-full h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500"></div>
          </div>
        ) : (
          books.map((book, index) => (
            <div
              key={index}
              className="w-[200px] border border-gray-300 rounded shadow-lg bg-white hover:scale-105 transition-transform duration-300"
            >
              <Link to={`/book/${isbns[index]}`}>
                <img
                  src={book.cover}
                  alt={book.title}
                  className="w-full h-40 object-cover rounded-t"
                />
              </Link>

              <div className="p-3">
                <h3 className="text-sm font-bold truncate">{book.title}</h3>
                <p className="text-xs text-gray-600 truncate">{book.authors}</p>
                <button
                  onClick={() => {
                    incrementBooksSold();
                    addToCart({
                      title: book.title,
                      author: book.authors,
                      cover: book.cover,
                      isbn: isbns[index],
                    });
                  }}
                  className="mt-2 w-[80%] mx-auto block bg-pink-500 text-white text-xs py-1.5 rounded-md shadow-sm hover:bg-pink-600 active:bg-pink-700 transition-colors duration-200"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Right Slider */}
      <RightSlider />

      {/* Chatbot Floating Button */}
      <BookChatbot />
    </div>
  );
};

export default HeroSection;
