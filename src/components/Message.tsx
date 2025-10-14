export default function Message({ message }) {
  return (
    <div className={`message message-${message.sender}`}>
      <div className="message-content">
        <p>{message.text}</p>
        <span className="message-time">
          {message.timestamp.toLocaleTimeString("vi-VN", {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
      </div>
    </div>
  );
}