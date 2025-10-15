// src/App.tsx
import { useState, type FormEvent } from "react";
import "./App.css";
import geminiService from "./services/geminiService";


type ChatType = {
  type: "bot" | "user";
  name: string;
  message: string;
};

function App() {
  const [question, setQuestion] = useState("");
  const [chat, setLogchat] = useState<ChatType[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const submitForm = async (e: FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;

    // log user
    setLogchat((a) => [...a, { type: "user", name: "User", message: question }]);
    setLoading(true);

    try {
      const restext = await geminiService.sendMessage(question);
      setLogchat((a) => [...a, { type: "bot", name: "Gemini", message: restext ?? "Lỗi" }]);
    } catch (err) {
      setLogchat((a) => [
        ...a,
        {
          type: "bot",
          name: "Gemini",
          message: 'Xin lỗi, hệ thống đang gặp sự cố. <br/><small style="opacity:.7">[ERR-CALL-GEMINI]</small>',
        },
      ]);
    } finally {
      setLoading(false);
      setQuestion("");
    }
  };

  return (
    <>
      <div className="content">
        {chat.map((item, index) => (
          <div key={index} className={item.type === "user" ? "right" : "left"}>
            <h3>{item.name}</h3>
            <p dangerouslySetInnerHTML={{ __html: item.message }} />
          </div>
        ))}
        {loading && <span>Loading...</span>}
      </div>
      <form onSubmit={submitForm}>
        <input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          type="text"
          placeholder="Nhập nội dung"
        />
        <button disabled={loading}>Gửi</button>
      </form>
    </>
  );
}

export default App;
