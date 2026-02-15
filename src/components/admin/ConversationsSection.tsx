import { useEffect, useState, useCallback } from "react";
import { getLeads, getMessages, type ChatLead, type ChatMessage } from "@/lib/chatbot-api";
import { format } from "date-fns";
import { MessageSquare, User } from "lucide-react";

export default function ConversationsSection() {
  const [leads, setLeads] = useState<ChatLead[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedLead, setSelectedLead] = useState<ChatLead | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loadingMessages, setLoadingMessages] = useState(false);

  const loadLeads = useCallback(async () => {
    try {
      const data = await getLeads();
      setLeads(data);
    } catch (err) {
      console.error("Error loading leads:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadLeads();
  }, [loadLeads]);

  const handleSelectLead = async (lead: ChatLead) => {
    setSelectedLead(lead);
    setLoadingMessages(true);
    try {
      const msgs = await getMessages(lead.id);
      setMessages(msgs);
    } catch (err) {
      console.error("Error loading messages:", err);
    } finally {
      setLoadingMessages(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-[20px]">
        <h1
          className="font-playfair text-[36px] font-bold tracking-[0.02em]"
          style={{ color: "#faf5eb" }}
        >
          Conversations
        </h1>
        <div className="flex gap-[20px] h-[calc(100vh-220px)]">
          <div className="w-[300px] space-y-[8px]">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="h-[60px] rounded-[4px] animate-pulse"
                style={{ background: "#1a1714" }}
              />
            ))}
          </div>
          <div
            className="flex-1 rounded-[4px] animate-pulse"
            style={{ background: "#1a1714" }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-[20px]">
      <div>
        <h1
          className="font-playfair text-[36px] font-bold tracking-[0.02em]"
          style={{ color: "#faf5eb" }}
        >
          Conversations
        </h1>
        <p
          className="text-[14px] font-inter mt-[5px]"
          style={{ color: "#8a8070" }}
        >
          View all chat transcripts
        </p>
      </div>

      <div className="flex gap-[20px]" style={{ height: "calc(100vh - 220px)" }}>
        {/* Conversation list */}
        <div
          className="w-[300px] rounded-[4px] overflow-y-auto flex-shrink-0"
          style={{
            background: "#1a1714",
            border: "1px solid #2a2320",
            boxShadow: "0 2px 8px rgba(0,0,0,0.35)",
          }}
        >
          {leads.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-[40px]">
              <MessageSquare
                className="w-8 h-8 mb-[10px]"
                style={{ color: "#3a3330" }}
              />
              <p
                className="text-[13px] font-inter"
                style={{ color: "#8a8070" }}
              >
                No conversations yet
              </p>
            </div>
          ) : (
            leads.map((lead) => (
              <button
                key={lead.id}
                onClick={() => handleSelectLead(lead)}
                className="w-full text-left px-[15px] py-[12px] transition-all duration-200"
                style={{
                  borderBottom: "1px solid #2a2320",
                  background:
                    selectedLead?.id === lead.id ? "#0f0d0a" : "transparent",
                  borderLeft:
                    selectedLead?.id === lead.id
                      ? "2px solid #D4A853"
                      : "2px solid transparent",
                }}
                onMouseEnter={(e) => {
                  if (selectedLead?.id !== lead.id) {
                    e.currentTarget.style.background = "#0f0d0a";
                  }
                }}
                onMouseLeave={(e) => {
                  if (selectedLead?.id !== lead.id) {
                    e.currentTarget.style.background = "transparent";
                  }
                }}
              >
                <div className="flex items-center gap-[10px]">
                  <div
                    className="w-[32px] h-[32px] rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: "#2a2320" }}
                  >
                    <User className="w-4 h-4" style={{ color: "#D4A853" }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4
                      className="text-[13px] font-inter font-semibold truncate"
                      style={{ color: "#faf5eb" }}
                    >
                      {lead.name}
                    </h4>
                    <p
                      className="text-[11px] font-inter truncate"
                      style={{ color: "#8a8070" }}
                    >
                      {lead.email}
                    </p>
                  </div>
                  <span
                    className="text-[10px] font-inter flex-shrink-0"
                    style={{ color: "#8a8070" }}
                  >
                    {format(new Date(lead.created_at), "MMM dd")}
                  </span>
                </div>
              </button>
            ))
          )}
        </div>

        {/* Chat view */}
        <div
          className="flex-1 rounded-[4px] flex flex-col"
          style={{
            background: "#1a1714",
            border: "1px solid #2a2320",
            boxShadow: "0 2px 8px rgba(0,0,0,0.35)",
          }}
        >
          {!selectedLead ? (
            <div className="flex flex-col items-center justify-center h-full">
              <MessageSquare
                className="w-12 h-12 mb-[15px]"
                style={{ color: "#2a2320" }}
              />
              <p
                className="font-playfair text-[18px] font-semibold"
                style={{ color: "#8a8070" }}
              >
                Select a conversation
              </p>
              <p
                className="text-[13px] font-inter mt-[5px]"
                style={{ color: "#5a5040" }}
              >
                Choose a lead from the list to view their chat history
              </p>
            </div>
          ) : (
            <>
              {/* Header */}
              <div
                className="px-[20px] py-[15px] flex items-center gap-[12px] flex-shrink-0"
                style={{ borderBottom: "1px solid #2a2320" }}
              >
                <div
                  className="w-[36px] h-[36px] rounded-full flex items-center justify-center"
                  style={{ background: "#2a2320" }}
                >
                  <User className="w-4 h-4" style={{ color: "#D4A853" }} />
                </div>
                <div>
                  <h4
                    className="font-playfair text-[16px] font-semibold"
                    style={{ color: "#faf5eb" }}
                  >
                    {selectedLead.name}
                  </h4>
                  <p
                    className="text-[11px] font-inter"
                    style={{ color: "#8a8070" }}
                  >
                    {selectedLead.email} · {selectedLead.phone} ·{" "}
                    {format(
                      new Date(selectedLead.created_at),
                      "MMM dd, yyyy HH:mm"
                    )}
                  </p>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto px-[20px] py-[20px] space-y-[15px]">
                {loadingMessages ? (
                  <div className="flex items-center justify-center py-[40px]">
                    <div
                      className="w-8 h-8 border-2 rounded-full animate-spin"
                      style={{
                        borderColor: "#2a2320",
                        borderTopColor: "#D4A853",
                      }}
                    />
                  </div>
                ) : messages.length === 0 ? (
                  <div className="text-center py-[40px]">
                    <p
                      className="text-[13px] font-inter"
                      style={{ color: "#8a8070" }}
                    >
                      No messages in this conversation yet
                    </p>
                  </div>
                ) : (
                  messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className="max-w-[70%] rounded-[4px] px-[15px] py-[10px]"
                        style={{
                          background:
                            msg.role === "user" ? "#D4A853" : "#0f0d0a",
                          color:
                            msg.role === "user" ? "#0f0d0a" : "#faf5eb",
                          boxShadow: "0 2px 8px rgba(0,0,0,0.35)",
                        }}
                      >
                        <p className="text-[13px] font-inter leading-[1.5]">
                          {msg.content}
                        </p>
                        <span
                          className="text-[10px] font-inter mt-[4px] block opacity-60"
                        >
                          {format(new Date(msg.created_at), "HH:mm")}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
