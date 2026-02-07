"use client";

import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot } from "lucide-react";
import BotTourCard from "./BotTourCard"; // <--- Import component mới

interface Message {
  text: string;
  sender: "user" | "bot";
}

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { text: "Chào bạn! Mình là trợ lý ảo VietTravell. Bạn cần tìm tour đi đâu?", sender: "bot" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = input;
    setMessages((prev) => [...prev, { text: userMsg, sender: "user" }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:8080/api/chat/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg }),
      });
      const data = await res.json();
      setMessages((prev) => [...prev, { text: data.reply, sender: "bot" }]);
    } catch (error) {
      setMessages((prev) => [...prev, { text: "Lỗi kết nối server!", sender: "bot" }]);
    } finally {
      setLoading(false);
    }
  };

  // --- HÀM XỬ LÝ TEXT THÀNH CARD (LOGIC MỚI) ---
  const renderMessageContent = (text: string) => {
    // Regex tìm chuỗi [TOUR:số]
    const regex = /\[TOUR:(\d+)\]/g;
    const parts = text.split(regex); 
    const matches = [...text.matchAll(regex)];

    if (matches.length === 0) return <p className="whitespace-pre-wrap">{text}</p>;

    return (
      <div>
        {parts.map((part, index) => {
          // Nếu phần này là ID số (do split regex tạo ra) -> Render Card
          if (matches.find(m => m[1] === part)) {
            return <BotTourCard key={index} tourId={part} />;
          }
          // Nếu là text thường -> Render text
          if (part.trim() === "") return null; // Bỏ khoảng trắng thừa
          return <p key={index} className="whitespace-pre-wrap mb-1">{part}</p>;
        })}
      </div>
    );
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="h-14 w-14 rounded-full bg-blue-600 text-white shadow-lg flex items-center justify-center hover:bg-blue-700 transition-transform hover:scale-110 animate-bounce"
        >
          <MessageCircle size={28} />
        </button>
      )}

      {isOpen && (
        <div className="w-80 md:w-96 h-[550px] bg-white rounded-2xl shadow-2xl flex flex-col border border-gray-200 overflow-hidden animate-in slide-in-from-bottom-10 fade-in duration-300">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4 flex items-center justify-between text-white">
            <div className="flex items-center gap-2">
              <div className="bg-white/20 p-1.5 rounded-full"><Bot size={20} /></div>
              <span className="font-bold">VietTravell AI</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1 rounded"><X size={20} /></button>
          </div>

          {/* Body Chat */}
          <div className="flex-1 overflow-y-auto p-4 bg-gray-50 space-y-4">
            {messages.map((msg, index) => (
              <div key={index} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                <div 
                  className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                    msg.sender === "user" 
                      ? "bg-blue-600 text-white rounded-br-none" 
                      : "bg-white border border-gray-200 text-gray-800 rounded-bl-none shadow-sm"
                  }`}
                >
                  {/* GỌI HÀM RENDER ĐẶC BIỆT Ở ĐÂY */}
                  {msg.sender === "bot" ? renderMessageContent(msg.text) : msg.text}
                </div>
              </div>
            ))}
            
            {loading && (
              <div className="flex justify-start">
                <div className="bg-gray-200 p-3 rounded-2xl rounded-bl-none animate-pulse">
                  <span className="text-xs text-gray-500">Đang tìm tour phù hợp...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 border-t bg-white flex gap-2">
            <input
              type="text"
              className="flex-1 border border-gray-300 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-blue-500"
              placeholder="Hỏi về tour..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />
            <button onClick={handleSend} disabled={loading} className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 disabled:bg-gray-400">
              <Send size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}