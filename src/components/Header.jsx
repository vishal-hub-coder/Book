import React, { useState } from "react";
import { IoIosLogIn } from "react-icons/io";
import { IoBookSharp } from "react-icons/io5";
import { AnimatePresence, motion } from "framer-motion";
import Login from "../pages/Login";
import { Link } from "react-router-dom";

const Header = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [username, setUsername] = useState("");

  return (
    <header className="bg-blue-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <IoBookSharp size={28} className="text-yellow-300 cursor-pointer" />
            <span className="text-xl font-bold cursor-pointer"><Link to={`/`}>LibraryBook</Link></span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-6">
           
            <Link to={`/`}>Home</Link>
            <Link to={`/books`}>Books</Link>
            <Link to={`/contact`}>Contact</Link>
            <Link to={`/cotegory`}>Category</Link>
          </nav>

          {/* Buttons */}
          <div className="flex items-center space-x-3">
            {username ? (
              <span className="font-semibold">Hi, {username}</span>
            ) : (
              <button
                onClick={() => setShowLogin(true)}
                className="hidden md:inline-flex px-4 py-2 bg-yellow-400 text-black rounded-lg font-semibold hover:bg-yellow-300 items-center gap-2"
              >
                <IoIosLogIn size={20} />
                Login
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Login Modal */}
<AnimatePresence>
{showLogin && (
<motion.div
className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
exit={{ opacity: 0 }}
>
<motion.div
style={{ transformStyle: "preserve-3d" }}
initial={{
scale: 0.5,
rotateY: -90,
rotateX: 45,
opacity: 0
}}
animate={{
scale: 1,
rotateY: 0,
rotateX: 0,
opacity: 1
}}
exit={{
scale: 0.5,
rotateY: 90,
rotateX: -45,
opacity: 0
}}
transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
className="bg-white p-6 rounded-2xl shadow-2xl w-96 relative"
>
{/* Close Button */}
<button
onClick={() => setShowLogin(false)}
className="absolute top-3 right-3 text-gray-500 hover:text-red-500 text-xl"
>
✖
</button>
<Login />
</motion.div>
</motion.div>
)}
</AnimatePresence>
    </header>
  );
};

export default Header;
