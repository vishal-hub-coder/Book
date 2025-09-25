import React from "react";
import { Link } from "react-router-dom";
import { FaInstagram, FaFacebook, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-blue-700 text-white py-8 mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* About */}
          <div>
            <h2 className="text-xl font-bold mb-2">LibraryBook</h2>
            <p className="text-sm text-gray-200">
              Your go-to place for borrowing, reading, and discovering amazing books.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Quick Links</h3>
            <ul className="space-y-1 text-sm">
              <li><Link to="/" className="hover:text-yellow-400">Home</Link></li>
              <li><Link to="/books" className="hover:text-yellow-400">Books</Link></li>
              <li><Link to="/cotegory" className="hover:text-yellow-400">Categories</Link></li>
              <li><Link to="/contact" className="hover:text-yellow-400">Contact</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Contact Us</h3>
            <p className="text-sm">Library Address: Uttam Nagar Near Metro Station 110059</p>
            <p className="text-sm">Email: vishalc9918@gmail.com</p>
            <p className="text-sm">Enquiry: 9326870893</p>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Follow Us</h3>
            <div className="flex space-x-4 text-lg">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-pink-400 transition"
              >
                <FaInstagram />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-400 transition"
              >
                <FaFacebook />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-sky-400 transition"
              >
                <FaTwitter />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Text */}
        <div className="border-t border-gray-500 mt-6 pt-4 text-center text-sm">
          © 2025 LibraryBook. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
