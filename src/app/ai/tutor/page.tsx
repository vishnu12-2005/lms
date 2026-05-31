"use client";

import React, { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { getAITutorResponse } from "@/services/gemini";
import { Sparkles, Send, Bot, User, Terminal } from "lucide-react";

export default function AITutorPage() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Array<{ sender: "user" | "bot"; text: string }>>([
    { sender: "bot", text: "Hello! I am your personal Nexora AI Tutor. Ask me any question about programming, algorithms, or RAG systems!" }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userText = input;
    setMessages((prev) => [...prev, { sender: "user", text: userText }]);
    setInput("");
    setIsTyping(true);

    const historyPayload = [
      ...messages.map((m) => ({
        role: m.sender === "user" ? ("user" as const) : ("model" as const),
        content: m.text
      })),
      { role: "user" as const, content: userText }
    ];

    try {
      const reply = await getAITutorResponse(historyPayload);
      setMessages((prev) => [...prev, { sender: "bot", text: reply }]);
    } catch (e) {
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          { sender: "bot", text: "Offline Mock Mode:\nTo calculate streak multipliers in Mongoose, you can use the `pre('save')` middleware hook. This captures the document modifications before saving it into MongoDB Atlas." }
        ]);
        setIsTyping(false);
      }, 1000);
      return;
    }
    setIsTyping(false);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 w-full max-w-full">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-sora font-extrabold text-white flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-cyan-400" /> AI Tutor Chat
          </h1>
          <p className="text-sm text-gray-400 font-poppins mt-1">Chat securely with a Gemini-powered tutor equipped with context on your study paths.</p>
        </div>

        {/* Chat window panel */}
        <div className="glass-card rounded-2xl border border-white/5 overflow-hidden flex flex-col h-[500px]">
          
          {/* Chat thread feed */}
          <div className="flex-1 p-6 overflow-y-auto space-y-4 font-poppins text-xs sm:text-sm">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex gap-3 max-w-[85%] ${
                  msg.sender === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                }`}
              >
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                  msg.sender === "user" ? "bg-cyan-500/10 text-cyan-400" : "bg-indigo-500/10 text-indigo-400"
                }`}>
                  {msg.sender === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>
                <div className={`p-4 rounded-2xl border leading-relaxed whitespace-pre-wrap ${
                  msg.sender === "user"
                    ? "bg-cyan-950/20 border-cyan-500/20 text-cyan-100"
                    : "bg-indigo-950/20 border-indigo-500/20 text-indigo-100"
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex gap-3 max-w-[85%] mr-auto items-center">
                <div className="w-8 h-8 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="flex gap-1">
                  <span className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: "0s" }} />
                  <span className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: "0.2s" }} />
                  <span className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: "0.4s" }} />
                </div>
              </div>
            )}
          </div>

          {/* Form input bar */}
          <form onSubmit={handleSend} className="bg-black/30 border-t border-white/5 p-4 flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a coding question..."
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all font-poppins"
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="btn-primary px-5 py-3 rounded-xl text-xs font-semibold text-white flex items-center justify-center font-poppins shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      </div>
    </DashboardLayout>
  );
}
