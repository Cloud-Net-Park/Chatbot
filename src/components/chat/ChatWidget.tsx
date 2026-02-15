import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send } from "lucide-react";
import ChatBubble from "./ChatBubble";
import TypingIndicator from "./TypingIndicator";
import PreChatForm from "./PreChatForm";
import { createLead, sendChatMessage } from "@/lib/chatbot-api";

interface Message {
  role: "user" | "bot";
  content: string;
}

const SUGGESTED_QUESTIONS = [
  "Programs",
  "Admissions",
  "Facilities",
  "Placements",
  "Contact",
];

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [leadId, setLeadId] = useState<string | null>(() => {
    return sessionStorage.getItem("chat_lead_id");
  });
  const [leadName, setLeadName] = useState<string>(() => {
    return sessionStorage.getItem("chat_lead_name") || "";
  });
  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = sessionStorage.getItem("chat_messages");
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [formCompleted, setFormCompleted] = useState(() => {
    return sessionStorage.getItem("chat_form_completed") === "true";
  });
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, scrollToBottom]);

  useEffect(() => {
    if (messages.length > 0) {
      sessionStorage.setItem("chat_messages", JSON.stringify(messages));
    }
  }, [messages]);

  const handleFormSubmit = async (data: {
    name: string;
    phone: string;
    email: string;
  }) => {
    try {
      const lead = await createLead(data);
      if (lead) {
        setLeadId(lead.id);
        setLeadName(data.name);
        sessionStorage.setItem("chat_lead_id", lead.id);
        sessionStorage.setItem("chat_lead_name", data.name);
        sessionStorage.setItem("chat_form_completed", "true");
        setFormCompleted(true);

        const welcomeMsg: Message = {
          role: "bot",
          content: `Thanks ${data.name}! Welcome to KPR College of Arts, Science and Research. How can I help you today? Feel free to ask about our programs, admissions, facilities, or anything else!`,
        };
        setMessages([welcomeMsg]);
      }
    } catch (err) {
      console.error("Error creating lead:", err);
    }
  };

  const handleSendMessage = async (text?: string) => {
    const messageText = text || input.trim();
    if (!messageText || !leadId) return;

    const userMessage: Message = { role: "user", content: messageText };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    try {
      const response = await sendChatMessage(messageText, leadId, [
        ...messages,
        userMessage,
      ]);
      const botMessage: Message = { role: "bot", content: response };
      setMessages((prev) => [...prev, botMessage]);
    } catch (err) {
      console.error("Error sending message:", err);
      const errorMsg: Message = {
        role: "bot",
        content:
          "I'm sorry, I'm having trouble right now. Please try again or contact our admissions office directly.",
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSuggestedClick = (topic: string) => {
    const questionMap: Record<string, string> = {
      Programs: "What programs does KPR College offer?",
      Admissions: "What are the admission requirements?",
      Facilities: "What facilities are available on campus?",
      Placements: "Tell me about placements at KPR College",
      Contact: "How can I contact the college?",
    };
    handleSendMessage(questionMap[topic] || topic);
  };

  return (
    <>
      {/* Floating chat button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 z-50 w-[56px] h-[56px] rounded-full flex items-center justify-center cursor-pointer animate-pulse-ring"
            style={{
              background: "#D4A853",
              boxShadow: "0 4px 14px rgba(40,30,20,0.4)",
            }}
          >
            <MessageCircle className="w-6 h-6" style={{ color: "#0f0d0a" }} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat widget */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed bottom-6 right-6 z-50 w-[380px] h-[560px] flex flex-col rounded-[6px] overflow-hidden"
            style={{
              background: "#0f0d0a",
              border: "1px solid #2a2320",
              boxShadow:
                "0 4px 14px rgba(40,30,20,0.15), 0 8px 32px rgba(0,0,0,0.5)",
            }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-[20px] py-[15px] flex-shrink-0"
              style={{
                background: "#1a1714",
                borderBottom: "1px solid #2a2320",
              }}
            >
              <div className="flex items-center gap-[10px]">
                <div
                  className="w-[36px] h-[36px] rounded-full flex items-center justify-center"
                  style={{ background: "#D4A853" }}
                >
                  <span
                    className="font-playfair text-[14px] font-bold"
                    style={{ color: "#0f0d0a" }}
                  >
                    K
                  </span>
                </div>
                <div>
                  <h4
                    className="font-playfair text-[15px] font-semibold leading-tight"
                    style={{ color: "#faf5eb" }}
                  >
                    KPR College
                  </h4>
                  <p
                    className="text-[11px] font-inter"
                    style={{ color: "#8a8070" }}
                  >
                    Online — Typically replies instantly
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-[28px] h-[28px] rounded-[4px] flex items-center justify-center transition-all duration-200 hover:opacity-80"
                style={{ background: "#2a2320" }}
              >
                <X className="w-4 h-4" style={{ color: "#faf5eb" }} />
              </button>
            </div>

            {!formCompleted ? (
              /* Pre-chat form */
              <div className="flex-1 overflow-hidden">
                <div
                  className="px-[20px] pt-[20px] pb-[10px]"
                  style={{ borderBottom: "1px solid #2a2320" }}
                >
                  <h3
                    className="font-playfair text-[18px] font-bold"
                    style={{ color: "#faf5eb" }}
                  >
                    Welcome! 👋
                  </h3>
                  <p
                    className="text-[13px] font-inter mt-[5px]"
                    style={{ color: "#8a8070" }}
                  >
                    Let us know a bit about you to get started
                  </p>
                </div>
                <PreChatForm onSubmit={handleFormSubmit} />
              </div>
            ) : (
              <>
                {/* Messages area */}
                <div
                  className="flex-1 overflow-y-auto px-[15px] py-[15px] space-y-[15px]"
                  style={{ scrollbarWidth: "thin", scrollbarColor: "#3a3330 transparent" }}
                >
                  {messages.map((msg, i) => (
                    <ChatBubble
                      key={i}
                      message={msg.content}
                      role={msg.role}
                      index={i}
                    />
                  ))}
                  {isTyping && <TypingIndicator />}
                  <div ref={messagesEndRef} />
                </div>

                {/* Suggested questions */}
                {messages.length <= 2 && !isTyping && (
                  <div
                    className="flex flex-wrap gap-[6px] px-[15px] py-[8px] flex-shrink-0"
                    style={{ borderTop: "1px solid #2a2320" }}
                  >
                    {SUGGESTED_QUESTIONS.map((q) => (
                      <button
                        key={q}
                        onClick={() => handleSuggestedClick(q)}
                        className="rounded-[4px] px-[10px] py-[5px] text-[12px] font-inter font-medium transition-all duration-200 hover:opacity-80 active:scale-[0.98]"
                        style={{
                          background: "transparent",
                          border: "1px solid #3a3330",
                          color: "#D4A853",
                        }}
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                )}

                {/* Input area */}
                <div
                  className="flex items-center gap-[8px] px-[15px] py-[12px] flex-shrink-0"
                  style={{
                    borderTop: "1px solid #2a2320",
                    background: "#1a1714",
                  }}
                >
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleSendMessage();
                    }}
                    placeholder="Type your message..."
                    className="flex-1 rounded-[4px] px-[12px] py-[8px] text-[13px] font-inter outline-none transition-all duration-200"
                    style={{
                      background: "#0f0d0a",
                      border: "1px solid #3a3330",
                      color: "#faf5eb",
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = "#D4A853";
                      e.target.style.boxShadow =
                        "0 0 0 3px rgba(212,168,83,0.15)";
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = "#3a3330";
                      e.target.style.boxShadow = "none";
                    }}
                  />
                  <button
                    onClick={() => handleSendMessage()}
                    disabled={!input.trim() || isTyping}
                    className="w-[36px] h-[36px] rounded-[4px] flex items-center justify-center transition-all duration-200 hover:opacity-80 active:scale-[0.98] disabled:opacity-40"
                    style={{ background: "#D4A853" }}
                  >
                    <Send
                      className="w-4 h-4"
                      style={{ color: "#0f0d0a" }}
                    />
                  </button>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
