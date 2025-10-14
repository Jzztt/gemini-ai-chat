import Message from "./Message";

export default function MessageList({ messages, messagesEndRef }) {
  return (
    <div className="messages-container">
      {messages.map((msg) => (
        <Message key={msg.id} message={msg} />
      ))}
      <div ref={messagesEndRef} />
    </div>
  );
}