import React from "react";
import { IoBookOutline } from "react-icons/io5";
import { FaTags } from "react-icons/fa";
import { Link } from "react-router-dom";

const LeftSlider = () => {
  return (
    <div className="w-[300px] h-[700px] border border-black rounded shadow-md bg-gray-50 p-4 flex flex-col gap-6">
      
      {/* Categories */}
      <div>
        <h2 className="text-lg font-bold mb-3 flex items-center gap-2 text-blue-700">
          <IoBookOutline /> Categories
        </h2>
        <ul className="space-y-2">
          <Link to="/fiction-books"><li className="cursor-pointer hover:text-pink-700">Fiction</li></Link>
          <Link to="/non-fiction-books"> <li className="cursor-pointer hover:text-pink-700">Non-Fiction</li></Link>
          <Link to="/science-books"><li className="cursor-pointer hover:text-pink-700">Science</li></Link>
         <Link to="/tech-books"><li className="cursor-pointer hover:text-pink-700">Technology</li></Link>
          
          <Link to="/history"><li className="cursor-pointer hover:text-pink-700">History</li></Link>
          
        </ul>
      </div>

      {/* Filters */}
      <div>
        <h2 className="text-lg font-bold mb-3 flex items-center gap-2 text-green-700">
          <FaTags /> Filters
        </h2>
        <div className="flex flex-col gap-2">
          <select className="p-2 border rounded focus:outline-none">
            <option>Sort by</option>
            <option>Newest</option>
            <option>Oldest</option>
            <option>Most Popular</option>
          </select>
          <input
            type="text"
            placeholder="Search..."
            className="p-2 border rounded focus:outline-none"
          />
        </div>
      </div>

      {/* Placeholder for future content */}
      <div className="mt-auto p-3 bg-gray-200 rounded text-center text-sm text-gray-600">
        📚 More features coming soon...
      </div>
    </div>
  );
};

export default LeftSlider;
