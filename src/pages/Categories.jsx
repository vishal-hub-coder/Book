import React from "react";
import { BookOpen, Globe, Heart, GraduationCap, Briefcase, Music } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";

const categories = [
  { name: "Fiction", icon: <BookOpen className="w-6 h-6 text-blue-500" /> },
  { name: "Non-Fiction", icon: <Globe className="w-6 h-6 text-green-500" /> },
  { name: "Romance", icon: <Heart className="w-6 h-6 text-pink-500" /> },
  { name: "Education", icon: <GraduationCap className="w-6 h-6 text-yellow-500" /> },
  { name: "Business", icon: <Briefcase className="w-6 h-6 text-purple-500" /> },
  { name: "Music & Arts", icon: <Music className="w-6 h-6 text-red-500" /> },
];

const Categories = () => {
  return (
<>
<Header/>
    <div className="p-8 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 min-h-screen">
      <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
        📚 Book Categories
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {categories.map((cat, index) => (
          <div
            key={index}
            className="flex items-center gap-4 p-5 bg-white rounded-xl shadow-md hover:shadow-lg transition transform hover:-translate-y-1 cursor-pointer"
          >
            <div className="flex-shrink-0">{cat.icon}</div>
            <span className="text-lg font-semibold text-gray-700">{cat.name}</span>
          </div>
        ))}
      </div>
    </div>
<Footer/>
</>
  );
};

export default Categories;
