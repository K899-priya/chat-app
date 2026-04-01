import { motion } from "framer-motion";
import type { Message } from "../types/chat";

interface Props {
  msg: Message;
  userId: string;
}

export default function MessageBubble({ msg, userId }: Props) {
  const isMe = msg.senderId === userId;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex ${isMe ? "justify-end" : "justify-start"} mb-3`}
    >
      <div
        className={`px-4 py-2 rounded-2xl max-w-xs shadow-md ${
          isMe
            ? "bg-blue-500 text-white rounded-br-none"
            : "bg-gray-700 text-white rounded-bl-none"
        }`}
      >
        {msg.message}
      </div>
    </motion.div>
  );
}