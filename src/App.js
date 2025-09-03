import React, { useState } from "react";

function App() {
  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const askAI = async () => {
    if (!prompt.trim()) return;

    // Add user message
    const newMessages = [...messages, { role: "user", content: prompt }];
    setMessages(newMessages);
    setPrompt("");
    setLoading(true);

    try {
      const res = await fetch("https://bursanajavatest.onrender.com/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      const text = await res.text();

      // Add AI response
      setMessages([...newMessages, { role: "assistant", content: text }]);
    } catch (error) {
      setMessages([
        ...newMessages,
        { role: "assistant", content: "⚠️ Error: " + error.message },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <div className="chat-container">
        <h2 className="title">🤖 AI Chat</h2>

        <div className="chat-box">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`message ${msg.role === "user" ? "user" : "assistant"}`}
            >
              {msg.content}
            </div>
          ))}

          {loading && <div className="message assistant">⏳ Thinking...</div>}
        </div>

        <div className="input-container">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Type your message..."
            onKeyDown={(e) => e.key === "Enter" && askAI()}
          />
          <button onClick={askAI}>Send</button>
        </div>
      </div>

      {/* Inline CSS for simplicity */}
      <style>{`
        .app {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea, #764ba2);
          padding: 20px;
        }
        .chat-container {
          background: #fff;
          border-radius: 12px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.2);
          width: 100%;
          max-width: 600px;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }
        .title {
          text-align: center;
          background: #4a4e69;
          color: #fff;
          padding: 15px;
          margin: 0;
        }
        .chat-box {
          flex: 1;
          padding: 15px;
          overflow-y: auto;
          max-height: 70vh;
        }
        .message {
          margin: 8px 0;
          padding: 10px 15px;
          border-radius: 10px;
          max-width: 75%;
          word-wrap: break-word;
          font-size: 15px;
        }
        .user {
          background: #4cafef;
          color: white;
          align-self: flex-end;
          border-bottom-right-radius: 0;
        }
        .assistant {
          background: #f1f1f1;
          color: #333;
          align-self: flex-start;
          border-bottom-left-radius: 0;
        }
        .input-container {
          display: flex;
          padding: 10px;
          border-top: 1px solid #ddd;
        }
        .input-container input {
          flex: 1;
          padding: 10px;
          border: 1px solid #ccc;
          border-radius: 6px;
          font-size: 15px;
        }
        .input-container button {
          margin-left: 10px;
          padding: 10px 16px;
          background: #4a4e69;
          color: white;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          transition: background 0.3s;
        }
        .input-container button:hover {
          background: #333;
        }
        @media (max-width: 600px) {
          .chat-container {
            max-width: 100%;
          }
          .message {
            font-size: 14px;
          }
        }
      `}</style>
    </div>
  );
}

export default App;
