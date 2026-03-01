import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot, User, Phone } from "lucide-react";
import { useStore } from "../store/useStore";

export function ChatBot() {
  const { chatMessages, sendChatMessage, isChatOpen, toggleChat } = useStore();
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages, isChatOpen]);

  const handleSend = () => {
    if (!input.trim()) return;
    sendChatMessage(input.trim());
    setInput("");
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const quickReplies = ["Track my order", "Return policy", "Delivery info", "Speak to agent"];

  return (
    <>
      {/* Chat Window */}
      {isChatOpen && (
        <div className="chatbot-window fade-in">
          {/* Header */}
          <div className="chatbot-header">
            <div className="chatbot-avatar">🤖</div>
            <div className="chatbot-info">
              <div className="chatbot-name">Mingle AI Assistant</div>
              <div className="chatbot-status">Online • Powered by GPT-3.5</div>
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <button style={{ background: "rgba(255,255,255,0.1)", border: "none", borderRadius: 8, padding: "6px 10px", color: "white", cursor: "pointer", fontSize: "0.75rem", display: "flex", alignItems: "center", gap: 4 }}>
                <Phone size={12} /> Call
              </button>
              <button onClick={toggleChat} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.7)", cursor: "pointer", padding: 4 }}>
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="chatbot-messages">
            {chatMessages.map((msg) => (
              <div key={msg.id} style={{ display: "flex", gap: 8, alignItems: "flex-start", flexDirection: msg.role === "user" ? "row-reverse" : "row" }}>
                <div style={{ width: 28, height: 28, borderRadius: "50%", background: msg.role === "user" ? "var(--primary)" : "#e5e7eb", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  {msg.role === "user" ? <User size={14} color="white" /> : <Bot size={14} color="#6B7280" />}
                </div>
                <div className={`chat-msg ${msg.role}`}>
                  {msg.content}
                  <div style={{ fontSize: "0.65rem", opacity: 0.6, marginTop: 4, textAlign: "right" }}>
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Replies */}
          <div style={{ padding: "8px 16px", display: "flex", gap: 6, flexWrap: "wrap", borderTop: "1px solid #e5e7eb", background: "white" }}>
            {quickReplies.map((reply) => (
              <button key={reply} onClick={() => { sendChatMessage(reply); }}
                style={{ background: "#F3F4F6", border: "1px solid #e5e7eb", borderRadius: 16, padding: "4px 12px", fontSize: "0.75rem", cursor: "pointer", color: "var(--text-dark)", transition: "all 0.2s", fontWeight: 500 }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "var(--primary)"; e.currentTarget.style.color = "white"; e.currentTarget.style.borderColor = "var(--primary)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "#F3F4F6"; e.currentTarget.style.color = "var(--text-dark)"; e.currentTarget.style.borderColor = "#e5e7eb"; }}>
                {reply}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className="chatbot-input-area">
            <input
              className="chatbot-input"
              type="text"
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
            />
            <button className="chatbot-send-btn" onClick={handleSend}>
              <Send size={16} />
            </button>
          </div>

          <div style={{ padding: "6px 16px", background: "#f8f9fa", borderTop: "1px solid #e5e7eb", fontSize: "0.7rem", color: "var(--text-muted)", textAlign: "center" }}>
            🔒 Conversations are encrypted & logged for quality
          </div>
        </div>
      )}

      {/* Trigger Button */}
      <button className="chatbot-trigger" onClick={toggleChat}>
        {isChatOpen ? <X size={26} /> : <MessageCircle size={26} />}
        {!isChatOpen && (
          <span style={{ position: "absolute", top: -4, right: -4, background: "var(--success)", borderRadius: "50%", width: 18, height: 18, fontSize: "0.6rem", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: "white" }}>
            1
          </span>
        )}
      </button>
    </>
  );
}
