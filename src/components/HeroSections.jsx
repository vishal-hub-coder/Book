import React from "react";
import { FaRocket, FaGift, FaFire } from "react-icons/fa";

const HeroSections = () => {
  return (
    <div className="w-full h-[50px] bg-yellow-300 flex items-center shadow-md overflow-hidden relative">
      <p className="absolute whitespace-nowrap animate-marquee text-lg font-bold flex items-center gap-8">
        <span className="flex items-center gap-2">
          <FaRocket className="text-red-500" /> Big Sale! Get up to 50% OFF on all books this week
        </span>
        <span className="flex items-center gap-2">
          <FaGift className="text-pink-600" /> Free shipping on orders above ₹500
        </span>
        <span className="flex items-center gap-2">
          <FaFire className="text-orange-500" /> Limited Time Offer!
        </span>
      </p>
    </div>
  );
};

export default HeroSections;
