import React, { createContext, useState, useContext } from "react";

const StatsContext = createContext();

export const StatsProvider = ({ children }) => {
  const [stats, setStats] = useState({
    usersLoggedIn: 10, // example starting value
    booksSold: 0,
    booksAvailable: 100, // example starting value
    totalBooks: 100
  });

  const incrementBooksSold = () => {
    setStats(prev => ({
      ...prev,
      booksSold: prev.booksSold + 1,
      booksAvailable: prev.booksAvailable > 0 ? prev.booksAvailable - 1 : 0
    }));
  };

  return (
    <StatsContext.Provider value={{ stats, incrementBooksSold }}>
      {children}
    </StatsContext.Provider>
  );
};

export const useStats = () => useContext(StatsContext);
