import React from "react";
import Header from "./Header";
import Footer from "./Footer";

const Success = () => {
  return (
  <>
  <Header/>
    <div className="flex justify-center items-center min-h-screen bg-green-100">
        
      <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
        <h1 className="text-3xl font-bold text-green-600">✅ Message Sent!</h1>
        <p className="mt-3 text-gray-700">
          Thank you for contacting us. We’ll get back to you soon.
        </p>
      </div>
    </div>
    <Footer/>
  </>
  );
};

export default Success;
