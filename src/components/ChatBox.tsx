import { useEffect, useState } from "react";
import { socket } from "../socket";
import MessageBubble from "./MessageBubble";
import { FiSend } from "react-icons/fi";
import { motion } from "framer-motion";
import type { Message, SendMessagePayload } from "../types/chat";

export default function ChatBox() {
  const [message, setMessage] = useState<string>("");
  const [messages, setMessages] = useState<Message[]>([]);

  const userId = "user1";
  const receiverId = "user2";

  useEffect(() => {
    // join user
    socket.emit("join", userId);

    // receive message
    const handleMessage = (data: Message) => {
      setMessages((prev) => [...prev, data]);
    };

    socket.on("receiveMessage", handleMessage);

    // cleanup (VERY IMPORTANT)
    return () => {
      socket.off("receiveMessage", handleMessage);
    };
  }, [userId]);

  const sendMessage = () => {
    if (!message.trim()) return;

    const payload: SendMessagePayload = {
      senderId: userId,
      receiverId,
      message,
    };

    socket.emit("sendMessage", payload);

    setMessages((prev) => [...prev, { senderId: userId, message }]);
    setMessage("");
  };

  return (
    <div className="flex flex-col w-3/4">
      
      {/* Header */}
      <div className="p-4 border-b border-gray-700 bg-gray-800">
        <h2 className="text-lg font-semibold">Chat</h2>
      </div>

      {/* Messages */}
      <div className="flex-1 p-4 overflow-y-auto space-y-1">
        {messages.map((msg, i) => (
          <MessageBubble key={i} msg={msg} userId={userId} />
        ))}
      </div>

      {/* Input */}
      <div className="p-4 flex gap-2 bg-gray-800 border-t border-gray-700">
        <input
          className="flex-1 p-3 rounded-lg bg-gray-700 outline-none"
          placeholder="Type a message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <motion.button
          whileTap={{ scale: 0.9 }}
          className="bg-blue-500 p-3 rounded-lg hover:bg-blue-600 transition"
          onClick={sendMessage}
        >
          <FiSend size={20} />
        </motion.button>
      </div>
    </div>
  );
}