import { useState, useRef, useEffect } from "react";
import geminiService from "../services/geminiService";
import MessageList from "./MessageList";
import InputArea from "./InputArea";
import "../styles/chat.css";

export default function ChatBox() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Xin chào! Tôi là trợ lý AI Gemini. Tôi có thể giúp bạn với nhiều câu hỏi và tác vụ. Bạn cần gì?",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    // Thêm tin nhắn user
    const userMessage = {
      id: messages.length + 1,
      text: text,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);
    setError(null);

    try {
      const response = await geminiService.sendMessage(text);

      const botMessage = {
        id: messages.length + 2,
        text: response,
        sender: "bot",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (err) {
      setError("Có lỗi xảy ra. Vui lòng thử lại.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleClearChat = () => {
    geminiService.clearHistory();
    setMessages([
      {
        id: 1,
        text: "Chat đã được xóa. Tôi sẵn sàng bắt đầu cuộc trò chuyện mới!",
        sender: "bot",
        timestamp: new Date(),
      },
    ]);
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h1>💬 Gemini AI Chat</h1>
        <button className="clear-btn" onClick={handleClearChat}>
          🗑️ Xóa Chat
        </button>
      </div>

      <MessageList messages={messages} messagesEndRef={messagesEndRef} />

      {error && <div className="error-message">{error}</div>}

      <InputArea onSendMessage={handleSendMessage} loading={loading} />
    </div>
  );
}