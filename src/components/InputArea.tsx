import { useState } from "react";

export default function InputArea({ onSendMessage, loading }) {
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (input.trim() && !loading) {
      onSendMessage(input);
      setInput("");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="input-area">
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="Nhập tin nhắn của bạn... (Shift+Enter để xuống dòng)"
        disabled={loading}
        rows="3"
      />
      <button onClick={handleSend} disabled={loading} className="send-btn">
        {loading ? "⏳ Đang gửi..." : "📤 Gửi"}
      </button>
    </div>
  );
}