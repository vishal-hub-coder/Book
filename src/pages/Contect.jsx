import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

const Contect = () => {
  const navigate = useNavigate();

  const [sendData, setSendData] = useState({
    name: "",
    email: "",
    password: ""
  });

  // Handle input changes
  const handleChange = (e) => {
    setSendData({
      ...sendData,
      [e.target.name]: e.target.value
    });
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Form Data:", sendData);

    // After successful sending, navigate to success page
    navigate("/success");
  };

  return (
 <>
 <Header/>
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
      <form
        className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md"
        onSubmit={handleSubmit}
      >
        <h4 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Contact Us
        </h4>

        {/* Name */}
        <input
          name="name"
          value={sendData.name}
          onChange={handleChange}
          type="text"
          placeholder="Enter Your Name"
          className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
        />

        {/* Email */}
        <input
          name="email"
          value={sendData.email}
          onChange={handleChange}
          type="email"
          placeholder="Enter Email Address"
          className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
        />

        {/* Password */}
        <input
          name="password"
          value={sendData.password}
          onChange={handleChange}
          type="password"
          placeholder="Enter Password"
          className="w-full p-3 mb-6 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
        />

        {/* Button */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white py-3 rounded-lg font-semibold shadow-md hover:shadow-lg hover:opacity-90 transition"
        >
          Send
        </button>
      </form>
    </div>
    <Footer/>
 </>
  );
};

export default Contect;
