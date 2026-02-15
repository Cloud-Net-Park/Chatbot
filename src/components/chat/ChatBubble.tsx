import { motion } from "framer-motion";

interface ChatBubbleProps {
  message: string;
  role: "user" | "bot";
  index: number;
}

export default function ChatBubble({ message, role, index }: ChatBubbleProps) {
  const isUser = role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, x: isUser ? 20 : -20, y: 10 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className={`flex ${isUser ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`max-w-[75%] rounded-[4px] px-[15px] py-[10px] font-inter text-[14px] leading-[1.5]`}
        style={{
          background: isUser ? "#D4A853" : "#1a1714",
          color: isUser ? "#0f0d0a" : "#faf5eb",
          boxShadow: "0 2px 8px rgba(0,0,0,0.35)",
        }}
      >
        {message}
      </div>
    </motion.div>
  );
}
