// src/context/CartContext.jsx
import React, { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [purchaseHistory, setPurchaseHistory] = useState([]);

  const addToCart = (book) => {
    setCart((prev) => [...prev, book]);
  };

  const checkout = () => {
    setPurchaseHistory((prev) => [...prev, ...cart]);
    setCart([]); // empty cart after purchase
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, checkout, purchaseHistory }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
