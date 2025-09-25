// src/components/BookChatbot.jsx
import React, { useState } from "react";

const BookChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hello! Please enter your email to continue." },
  ]);
  const [input, setInput] = useState("");

  const handleLogin = () => {
    if (email.trim() === "") return;
    setIsLoggedIn(true);
    setMessages([
      ...messages,
      { sender: "user", text: email },
      {
        sender: "bot",
        text: "Welcome! What kind of books are you interested in? 📚",
        options: ["Fiction", "Science", "Technology", "History"],
      },
    ]);
  };

  const handleSend = (option) => {
    const userMessage = option || input;
    if (userMessage.trim() === "") return;

    setMessages((prev) => [...prev, { sender: "user", text: userMessage }]);

    setTimeout(() => {
      let botResponse = "";
      switch (userMessage.toLowerCase()) {
        case "fiction":
          botResponse = "Great! You can check our Fiction Books page.";
          break;
        case "science":
          botResponse = "We have amazing Science Books, want me to show you?";
          break;
        case "technology":
          botResponse = "Technology Books section is updated daily!";
          break;
        case "history":
          botResponse = "History lovers will enjoy our History Books section.";
          break;
        default:
          botResponse = "Sorry, I only understand book categories for now.";
      }
      setMessages((prev) => [...prev, { sender: "bot", text: botResponse }]);
    }, 500);

    setInput("");
  };

  return (
    <div>
      {/* Chatbot Button */}
      <button
        className="fixed bottom-4 right-4 bg-blue-600 text-white px-4 py-2 rounded-full shadow-lg"
        onClick={() => setIsOpen(!isOpen)}
      >
        💬 Chat
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-16 right-4 w-80 bg-white rounded-lg shadow-lg border flex flex-col overflow-hidden">
          <div className="bg-blue-600 text-white p-3 font-bold">Book Chatbot</div>
          <div className="flex-1 p-3 overflow-y-auto max-h-96">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`my-1 p-2 rounded-lg ${
                  msg.sender === "bot"
                    ? "bg-gray-200 text-left"
                    : "bg-blue-100 text-right"
                }`}
              >
                {msg.text}
                {msg.options && (
                  <div className="mt-2 space-x-2">
                    {msg.options.map((opt, i) => (
                      <button
                        key={i}
                        onClick={() => handleSend(opt)}
                        className="bg-blue-500 text-white px-2 py-1 rounded text-sm"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Input Area */}
          <div className="border-t p-2 flex gap-2">
            {!isLoggedIn ? (
              <>
                <input
                  type="email"
                  placeholder="Enter email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 border p-2 rounded"
                />
                <button
                  onClick={handleLogin}
                  className="bg-green-500 text-white px-3 rounded"
                >
                  Login
                </button>
              </>
            ) : (
              <>
                <input
                  type="text"
                  placeholder="Type a message"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  className="flex-1 border p-2 rounded"
                />
                <button
                  onClick={() => handleSend()}
                  className="bg-blue-500 text-white px-3 rounded"
                >
                  Send
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default BookChatbot;
