import { useState } from "react";

export default function Chat() {
  const [messages, setMessages] = useState([
    {
      role: "ai",
      text: "🌱 Welcome! Ask me anything about crops, weather, fertilizers, or schemes.",
    },
  ]);

  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = {
      role: "user",
      text: input,
    };

    // Mock AI response (Phase-1 only)
    const aiReply = {
      role: "ai",
      text:
        "✅ I have received your question.\n\n" +
        "📌 This is a demo advisory response.\n" +
        "AI-based guidance will appear here once backend is connected.",
    };

    setMessages((prev) => [...prev, userMessage, aiReply]);
    setInput("");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(180deg, #e8f5e9, #f1f8e9)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: 16,
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 520,
          background: "#ffffff",
          borderRadius: 18,
          boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: 16,
            background: "#2e7d32",
            color: "#ffffff",
            textAlign: "center",
            fontWeight: "bold",
            fontSize: 18,
          }}
        >
          🌾 Farmer Advisory Chat
        </div>

        {/* Messages */}
        <div
          style={{
            flex: 1,
            padding: 14,
            overflowY: "auto",
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          {messages.map((msg, i) => (
            <div
              key={i}
              style={{
                alignSelf: msg.role === "user" ? "flex-end" : "flex-start",
                background:
                  msg.role === "user" ? "#c8e6c9" : "#f1f8e9",
                color: "#1b1b1b",
                padding: "12px 14px",
                borderRadius: 16,
                maxWidth: "80%",
                fontSize: 14,
                lineHeight: 1.4,
                whiteSpace: "pre-line",
              }}
            >
              {msg.text}
            </div>
          ))}
        </div>

        {/* Input */}
        <div
          style={{
            padding: 12,
            display: "flex",
            gap: 8,
            borderTop: "1px solid #e0e0e0",
          }}
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your farming question..."
            style={{
              flex: 1,
              padding: "10px 14px",
              borderRadius: 20,
              border: "1px solid #ccc",
              outline: "none",
              fontSize: 14,
              color: "#000",
              background: "#ffffff",
            }}
          />

          <button
            onClick={handleSend}
            style={{
              padding: "10px 18px",
              borderRadius: 20,
              border: "none",
              background: "#2e7d32",
              color: "#ffffff",
              cursor: "pointer",
              fontWeight: "bold",
              fontSize: 14,
            }}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
