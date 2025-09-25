import React from "react";
import { useStats } from "../context/StatsContext";
import { FaUser, FaBook, FaShoppingCart, FaLayerGroup } from "react-icons/fa";

const Users = () => {
  const { stats } = useStats();

  const cards = [
    {
      label: "Users Logged In",
      value: stats.usersLoggedIn,
      icon: <FaUser className="text-4xl text-blue-500" />,
      gradient: "from-blue-100 to-blue-50",
    },
    {
      label: "Books Sold",
      value: stats.booksSold,
      icon: <FaShoppingCart className="text-4xl text-green-500" />,
      gradient: "from-green-100 to-green-50",
    },
    {
      label: "Books Available",
      value: stats.booksAvailable,
      icon: <FaBook className="text-4xl text-yellow-500" />,
      gradient: "from-yellow-100 to-yellow-50",
    },
    {
      label: "Total Books",
      value: stats.totalBooks,
      icon: <FaLayerGroup className="text-4xl text-purple-500" />,
      gradient: "from-purple-100 to-purple-50",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full p-6">
      {cards.map((card, idx) => (
        <div
          key={idx}
          className={`bg-gradient-to-br ${card.gradient} rounded-xl shadow-lg p-6 flex flex-col items-center justify-center transition-transform transform hover:scale-105 hover:shadow-2xl`}
        >
          {card.icon}
          <p className="text-3xl font-bold mt-3">{card.value}</p>
          <p className="text-gray-700 font-medium mt-1">{card.label}</p>
        </div>
      ))}
    </div>
  );
};

export default Users;
