// src/pages/Cart.jsx
import React from "react";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const { cart, checkout } = useCart();

  if (cart.length === 0) {
    return <div className="p-6 text-lg">Your cart is empty.</div>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">🛒 Your Cart</h1>
      <div className="space-y-4">
        {cart.map((book, index) => (
          <div
            key={index}
            className="flex items-center gap-4 border p-3 rounded shadow"
          >
            <img
              src={book.cover}
              alt={book.title}
              className="h-20 w-16 object-cover rounded"
            />
            <div>
              <h2 className="font-semibold">{book.title}</h2>
              <p className="text-sm text-gray-600">{book.author}</p>
            </div>
          </div>
        ))}
      </div>
      <button
        onClick={checkout}
        className="mt-6 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
      >
        Checkout
      </button>
    </div>
  );
};

export default Cart;
