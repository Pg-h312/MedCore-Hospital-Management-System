
import { useState } from "react";
import API from "../services/api";
import "../App.css";

function AIAssistant() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hello! Welcome to MedCore AI Assistant. How can I help you?"
    }
  ]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async (e) => {
    e.preventDefault();

    if (!message.trim() || loading) return;

    const userMessage = message.trim();

    setMessages((prev) => [
      ...prev,
      { role: "user", text: userMessage }
    ]);

    setMessage("");
    setLoading(true);

    try {
      const response = await API.post("/ai/chat", {
        message: userMessage
      });

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: response.data.reply || "No response received."
        }
      ]);
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        "Unable to connect to AI Assistant.";

      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: errorMessage }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="appointment-page ai-page">
      <div className="page-heading">
        <div>
          <h1>MedCore AI Assistant</h1>
          <p>Ask general questions about hospital services</p>
        </div>
      </div>

      <div className="ai-chat-box">
        <div className="ai-messages">
          {messages.map((item, index) => (
            <div
              key={index}
              className={`ai-message ${item.role}`}
            >
              <strong>
                {item.role === "user" ? "You" : "MedCore AI"}
              </strong>
              <p>{item.text}</p>
            </div>
          ))}

          {loading && (
            <div className="ai-message assistant">
              <p>AI is thinking...</p>
            </div>
          )}
        </div>

        <form className="ai-input-form" onSubmit={sendMessage}>
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Ask about hospital services..."
            disabled={loading}
          />
          <button type="submit" disabled={loading || !message.trim()}>
            Send
          </button>
        </form>
      </div>

      <p className="ai-disclaimer">
        AI responses are for general information only, not medical advice.
        Do not enter patient names, medical records or other private data.
        For emergencies, contact emergency services or hospital staff.
      </p>
    </div>
  );
}

export default AIAssistant;
