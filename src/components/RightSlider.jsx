import React, { useState } from "react";
import { FaArrowLeft } from "react-icons/fa";

const RightSlider = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed top-1/2 right-0 bg-[rgb(237,55,152)] text-white px-2 py-11 rounded-l shadow-lg hover:bg-zinc-600"
        >
          <FaArrowLeft />
        </button>
      )}

      {/* Slider Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-72 bg-white shadow-lg transform transition-transform duration-300 z-50 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Close Button */}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-2 right-2 text-gray-500 hover:text-red-500 text-xl font-bold"
        >
          ×
        </button>

        <div className="p-5 space-y-5">
          <h2 className="text-lg font-bold mb-4">Special Offers</h2>

          {/* Ad 1 */}
          <div className="bg-yellow-100 p-3 rounded-lg shadow-md">
            <img
              src="https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400"
              alt="Fiction Sale"
              className="w-full h-28 object-cover rounded"
            />
            <p className="mt-2 font-semibold text-sm">🔥 20% Off on Fiction Books</p>
            <button className="mt-2 w-full bg-pink-500 text-white text-sm py-1 rounded hover:bg-pink-600">
              Shop Now
            </button>
          </div>

          {/* Ad 2 */}
          <div className="bg-green-100 p-3 rounded-lg shadow-md">
            <img
              src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400"
              alt="Buy 2 Get 1 Free"
              className="w-full h-28 object-cover rounded"
            />
            <p className="mt-2 font-semibold text-sm">📚 Buy 2 Get 1 Free</p>
            <button className="mt-2 w-full bg-green-500 text-white text-sm py-1 rounded hover:bg-green-600">
              Grab Offer
            </button>
          </div>

          {/* Ad 3 */}
          <div className="bg-blue-100 p-3 rounded-lg shadow-md">
            <img
              src="https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=400"
              alt="Free Delivery"
              className="w-full h-28 object-cover rounded"
            />
            <p className="mt-2 font-semibold text-sm">🚚 Free Delivery on Orders Above ₹500</p>
            <button className="mt-2 w-full bg-blue-500 text-white text-sm py-1 rounded hover:bg-blue-600">
              Order Now
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default RightSlider;
