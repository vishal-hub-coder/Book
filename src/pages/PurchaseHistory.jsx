// src/pages/PurchaseHistory.jsx
import React from "react";
import { useCart } from "../context/CartContext";

const PurchaseHistory = () => {
  const { purchaseHistory } = useCart();

  if (purchaseHistory.length === 0) {
    return <div className="p-6 text-lg">No purchases yet.</div>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">📜 Purchase History</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {purchaseHistory.map((book, index) => (
          <div key={index} className="bg-white rounded shadow p-4">
            <img
              src={book.cover}
              alt={book.title}
              className="h-40 w-full object-cover rounded"
            />
            <h2 className="mt-2 font-semibold">{book.title}</h2>
            <p className="text-sm text-gray-600">{book.author}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PurchaseHistory;
