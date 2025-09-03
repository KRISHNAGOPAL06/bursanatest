import React, { useState } from "react";

function App() {
  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // Update this to your deployed Spring Boot URL
  const BASE_URL = "https://bursanajavatest.onrender.com";  

  // Login via Spring Boot API
  const handleLogin = async () => {
    if (!username || !password) return alert("Enter credentials!");

    try {
      const res = await fetch(`${BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (data.success) {
        setIsLoggedIn(true);
      } else {
        alert("Invalid credentials ❌");
      }
    } catch (error) {
      alert("Error: " + error.message);
    }
  };

  // AI Chat function
  const askAI = async () => {
    if (!prompt.trim()) return;

    const newMessages = [...messages, { role: "user", content: prompt }];
    setMessages(newMessages);
    setPrompt("");
    setLoading(true);

    try {
      const res = await fetch(`${BASE_URL}/api/ai/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      const text = await res.text();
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
      {!isLoggedIn ? (
        <div className="login-container">
          <h2>Login</h2>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button onClick={handleLogin}>Login</button>
        </div>
      ) : (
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
      )}

      {/* CSS omitted for brevity */}
    </div>
  );
}

export default App;
