// src/pages/BookDetails.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FaPlus, FaMinus, FaHeart, FaShoppingCart } from "react-icons/fa";
import { AiOutlineCreditCard, AiOutlineQrcode } from "react-icons/ai";

import { Link } from "react-router-dom";
import Header from "../components/Header";

const BookDetails = () => {
  const { isbn } = useParams(); // route: /book/:isbn
  const [book, setBook] = useState(null);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await fetch(
          `https://openlibrary.org/api/books?bibkeys=ISBN:${isbn}&format=json&jscmd=data`
        );
        const data = await res.json();
        const bookData = data[`ISBN:${isbn}`];

        if (bookData) {
          setBook({
            id: isbn,
            title: bookData.title,
            cover:
              bookData.cover?.large ||
              bookData.cover?.medium ||
              "https://via.placeholder.com/200",
            authors:
              bookData.authors?.map((a) => a.name).join(", ") || "Unknown",
            description:
              typeof bookData.notes === "string"
                ? bookData.notes
                : "No description available.",
            price: (Math.random() * 500 + 200).toFixed(2), // ₹200 - ₹700
          });
        } else {
          setBook({
            id: isbn,
            title: "Unknown Book",
            cover: "https://via.placeholder.com/200",
            authors: "Unknown",
            description: "No description available.",
            price: (Math.random() * 500 + 200).toFixed(2),
          });
        }
      } catch (error) {
        console.error("Error fetching book:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [isbn]);

  const incrementQty = () => setQty((prev) => prev + 1);
  const decrementQty = () => setQty((prev) => (prev > 1 ? prev - 1 : 1));

  const handleAddToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existing = cart.find((item) => item.id === book.id);

    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ ...book, qty });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`Added ${qty} of "${book.title}" to cart!`);
  };

  const handleAddToWishlist = () => {
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    const exists = wishlist.some((item) => item.id === book.id);

    if (!exists) {
      wishlist.push(book);
      localStorage.setItem("wishlist", JSON.stringify(wishlist));
      alert(`"${book.title}" added to wishlist!`);
    } else {
      alert(`"${book.title}" is already in your wishlist.`);
    }
  };

  if (loading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-70 z-50">
        
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-300 border-t-pink-500"></div>
      </div>
    );
  }

  if (!book) {
    return <p className="p-6 text-gray-500">Book not found.</p>;
  }

  const totalPrice = (qty * parseFloat(book.price)).toFixed(2);

  return (
    <div className="p-6 flex flex-col md:flex-row gap-8">
      {/* LEFT SIDE - Book Info */}
      <div className="flex-1 bg-white p-6 rounded-2xl shadow-lg">
        <img
          src={book.cover}
          alt={book.title}
          className="w-64 h-auto rounded-lg shadow-md mx-auto"
        />

        <h1 className="text-3xl font-bold mt-4 text-center">{book.title}</h1>
        <p className="text-gray-600 text-sm mt-1 text-center">
          By {book.authors}
        </p>

        <p className="mt-4 text-gray-700 leading-relaxed text-justify">
          {book.description}
        </p>

        {/* Quantity Controls */}
        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            onClick={decrementQty}
            className="p-2 rounded-full bg-gray-200 hover:bg-gray-300"
          >
            <FaMinus />
          </button>
          <span className="px-4 text-lg font-semibold">{qty}</span>
          <button
            onClick={incrementQty}
            className="p-2 rounded-full bg-gray-200 hover:bg-gray-300"
          >
            <FaPlus />
          </button>
        </div>

        {/* Cart & Wishlist */}
        <div className="mt-6 flex gap-4 justify-center">
          <button
            onClick={handleAddToCart}
            className="flex items-center gap-2 bg-pink-500 text-white px-5 py-2 rounded-lg shadow hover:bg-pink-600"
          >
            <FaShoppingCart /> Add to Cart
          </button>
          <button
            onClick={handleAddToWishlist}
            className="flex items-center gap-2 bg-yellow-500 text-white px-5 py-2 rounded-lg shadow hover:bg-yellow-600"
          >
            <FaHeart /> Wishlist
          </button>
        </div>
      </div>

      {/* RIGHT SIDE - Payment Summary */}
      <div className="w-full md:w-96 bg-white p-6 rounded-2xl shadow-xl border">
        <h2 className="text-2xl font-bold mb-4 text-center">Order Summary</h2>

        <div className="flex justify-between mb-2">
          <span>Price per book:</span>
          <span>₹{book.price}</span>
        </div>

        <div className="flex justify-between mb-2">
          <span>Quantity:</span>
          <span>{qty}</span>
        </div>

        <hr className="my-3" />

        <div className="flex justify-between text-lg font-semibold">
          <span>Total:</span>
          <span>₹{totalPrice}</span>
        </div>

        {/* Payment Methods */}
        <div className="mt-6 space-y-4">

          <Link to="/payment">
          <button
            onClick={() => 
              console.log(`Proceeding to card/UPI payment of ₹${totalPrice}`)
            }
            className="flex items-center justify-center gap-2 w-full bg-green-500 text-white px-6 py-3 rounded-lg shadow hover:bg-green-600 active:bg-green-700"
          >
            <AiOutlineCreditCard size={22} /> Pay with Card / UPI
          </button>
          </Link>

          <div className="bg-gray-100 p-4 rounded-lg text-center shadow-inner">
            <AiOutlineQrcode size={50} className="mx-auto text-gray-600" />
            <p className="mt-2 text-sm text-gray-500">Scan to Pay via QR</p>
            <img
              src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=test@upi&am=${totalPrice}`}
              alt="QR Code"
              className="mx-auto mt-3 rounded shadow"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
