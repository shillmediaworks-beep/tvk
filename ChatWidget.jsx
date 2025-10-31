import { useEffect, useState } from "react";
import io from "socket.io-client";

// Backend server URL (change if deployed in production)
const socket = io("http://localhost:5000");

export default function ChatWidget() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Identify user (you can replace "User123" with logged-in user ID/name)
    socket.emit("join", "User123");

    // Listen for incoming messages
    socket.on("message", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    // Cleanup
    return () => {
      socket.off("message");
    };
  }, []);

  const sendMessage = () => {
    if (!text.trim()) return;
    const msg = { user: "User123", text };
    socket.emit("message", msg);
    setMessages((prev) => [...prev, msg]);
    setText("");
  };

  return (
    <div className="fixed bottom-5 right-5">
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-blue-600 text-white p-3 rounded-full shadow-lg"
        >
          💬
        </button>
      )}

      {/* Chat Box */}
      {isOpen && (
        <div className="w-80 bg-white shadow-2xl rounded-lg flex flex-col">
          {/* Header */}
          <div className="flex justify-between items-center p-2 bg-blue-600 text-white rounded-t-lg">
            <span className="font-bold">Live Chat</span>
            <button onClick={() => setIsOpen(false)}>✖</button>
          </div>

          {/* Messages */}
          <div className="h-64 overflow-y-auto p-2 text-sm">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`mb-1 ${
                  m.user === "User123" ? "text-right" : "text-left"
                }`}
              >
                <span
                  className={`inline-block px-2 py-1 rounded ${
                    m.user === "User123"
                      ? "bg-blue-500 text-white"
                      : "bg-gray-200 text-black"
                  }`}
                >
                  {m.text}
                </span>
              </div>
            ))}
          </div>

          {/* Input Box */}
          <div className="flex border-t">
            <input
              className="flex-1 p-2 outline-none text-sm"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type message..."
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <button
              onClick={sendMessage}
              className="px-3 bg-blue-600 text-white text-sm"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
