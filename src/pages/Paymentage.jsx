// src/pages/PaymentPage.jsx
import React, { useState } from "react";
import Header from "../components/Header"
import Footer from "../components/Footer"
const PaymentPage = () => {
  const [method, setMethod] = useState("card");

  const handlePayment = (e) => {
    e.preventDefault();
    alert("Payment submitted successfully!");
  };

  return (
<>
<Header/>
    <div className="min-h-screen bg-gray-100 p-6 flex justify-center items-center">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-2xl">
        <h1 className="text-2xl font-bold mb-4">💳 Payment Page</h1>

        {/* Select Payment Method */}
        <div className="mb-6">
          <label className="block mb-2 font-semibold">Payment Method:</label>
          <select
            value={method}
            onChange={(e) => setMethod(e.target.value)}
            className="w-full border p-2 rounded"
          >
            <option value="card">Debit / Credit Card</option>
            <option value="upi">UPI / Online Banking</option>
          </select>
        </div>

        {/* Payment Form */}
        <form onSubmit={handlePayment} className="space-y-4">
          {/* Common Details */}
          <div>
            <label className="block font-semibold">Full Name</label>
            <input
              type="text"
              required
              placeholder="Enter your full name"
              className="w-full border p-2 rounded"
            />
          </div>

          <div>
            <label className="block font-semibold">Mobile Number</label>
            <input
              type="tel"
              required
              placeholder="Enter your mobile number"
              className="w-full border p-2 rounded"
            />
          </div>

          <div>
            <label className="block font-semibold">Aadhaar Number</label>
            <input
              type="text"
              required
              placeholder="Enter your Aadhaar number"
              className="w-full border p-2 rounded"
            />
          </div>

          <div>
            <label className="block font-semibold">PAN Number</label>
            <input
              type="text"
              required
              placeholder="Enter your PAN number"
              className="w-full border p-2 rounded"
            />
          </div>

          {/* Card Payment Fields */}
          {method === "card" && (
            <>
              <div>
                <label className="block font-semibold">Card Number</label>
                <input
                  type="text"
                  required
                  placeholder="XXXX XXXX XXXX XXXX"
                  className="w-full border p-2 rounded"
                />
              </div>

              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block font-semibold">Expiry Date</label>
                  <input
                    type="month"
                    required
                    className="w-full border p-2 rounded"
                  />
                </div>
                <div className="flex-1">
                  <label className="block font-semibold">CVV</label>
                  <input
                    type="password"
                    required
                    placeholder="123"
                    className="w-full border p-2 rounded"
                  />
                </div>
              </div>
            </>
          )}

          {/* UPI / Online Banking Fields */}
          {method === "upi" && (
            <div>
              <label className="block font-semibold">UPI ID / Bank Account</label>
              <input
                type="text"
                required
                placeholder="yourname@upi or bank account number"
                className="w-full border p-2 rounded"
              />
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600"
          >
            Pay Now
          </button>
        </form>
      </div>
    </div>
<Footer/>
</>
  );
};

export default PaymentPage;
