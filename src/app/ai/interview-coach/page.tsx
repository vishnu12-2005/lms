"use client";

import React, { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Sparkles, MessageSquare, Bot, User, CheckCircle, Trophy, ArrowRight } from "lucide-react";

export default function AIInterviewCoachPage() {
  const [topic, setTopic] = useState("frontend");
  const [sessionActive, setSessionActive] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Array<{ sender: "coach" | "candidate"; text: string }>>([]);
  const [score, setScore] = useState<number | null>(null);
  const [isTyping, setIsTyping] = useState(false);

  const startSession = () => {
    setSessionActive(true);
    setMessages([
      { sender: "coach", text: "Welcome to your Nexora Mock Interview Session. I am your interviewer Thorne. Let's begin: What is the difference between debounce and throttle?" }
    ]);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setMessages((prev) => [...prev, { sender: "candidate", text: input }]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { sender: "coach", text: "Excellent explanation. Now for the next question: Can you describe the primary difference between a NoSQL Atlas schema store and standard relation charts?" }
      ]);
      setIsTyping(false);
    }, 1500);
  };

  const finishSession = () => {
    setScore(88);
  };

  const resetSession = () => {
    setSessionActive(false);
    setMessages([]);
    setScore(null);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 w-full max-w-full">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-sora font-extrabold text-white flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-pink-400 animate-pulse" /> AI Technical Interview Coach
          </h1>
          <p className="text-sm text-gray-400 font-poppins mt-1">Simulate software engineering interviews in real-time with comprehensive score evaluations.</p>
        </div>

        {score !== null ? (
          <div className="glass-card p-8 rounded-2xl border border-indigo-500/20 max-w-2xl mx-auto text-center space-y-6 font-poppins">
            <Trophy className="w-16 h-16 text-yellow-400 mx-auto" />
            <h3 className="text-2xl font-sora font-bold text-white">Interview Complete</h3>
            <span className="text-3xl font-extrabold text-cyan-400 block">Score: {score} / 100</span>
            <p className="text-xs text-gray-400 leading-relaxed max-w-md mx-auto">
              "Outstanding conceptual clarity. Tip: Add that debouncing delays execution until a timeout expires, whereas throttling guarantees periodic trigger execution."
            </p>
            <button
              onClick={resetSession}
              className="btn-primary px-8 py-2.5 rounded-xl text-xs font-semibold text-white mt-4"
            >
              Start New Mock
            </button>
          </div>
        ) : sessionActive ? (
          <div className="glass-card rounded-2xl border border-white/5 overflow-hidden flex flex-col h-[500px]">
            {/* Chat feed */}
            <div className="flex-1 p-6 overflow-y-auto space-y-4 font-poppins text-xs sm:text-sm">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex gap-3 max-w-[85%] ${
                    msg.sender === "candidate" ? "ml-auto flex-row-reverse" : "mr-auto"
                  }`}
                >
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                    msg.sender === "candidate" ? "bg-cyan-500/10 text-cyan-400" : "bg-indigo-500/10 text-indigo-400"
                  }`}>
                    {msg.sender === "candidate" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                  </div>
                  <div className={`p-4 rounded-2xl border leading-relaxed whitespace-pre-wrap ${
                    msg.sender === "candidate"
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

            {/* Input bar */}
            <div className="bg-black/30 border-t border-white/5 p-4 flex gap-3 items-center">
              <form onSubmit={handleSend} className="flex-1 flex gap-3">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type your mock interview response..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all font-poppins"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  className="btn-primary px-5 py-3 rounded-xl text-xs font-semibold text-white font-poppins shrink-0"
                >
                  Send
                </button>
              </form>
              <button
                onClick={finishSession}
                className="btn-secondary px-4 py-3 rounded-xl text-xs font-semibold text-red-400 hover:text-red-300 font-poppins shrink-0"
              >
                Complete Mock
              </button>
            </div>
          </div>
        ) : (
          <div className="glass-card p-8 rounded-2xl border border-white/5 max-w-xl mx-auto space-y-6 font-poppins">
            <h3 className="text-lg font-sora font-bold text-white mb-4">Interviews Specifications</h3>
            
            <div className="space-y-4">
              <div>
                <label className="text-[10px] text-gray-400 font-bold block uppercase tracking-wider mb-2">Interview focus Domain</label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: "frontend", title: "Frontend Engineering" },
                    { id: "backend", title: "Backend Systems" }
                  ].map((d) => (
                    <button
                      key={d.id}
                      onClick={() => setTopic(d.id)}
                      className={`py-3 rounded-xl text-xs font-semibold border transition-all duration-300 ${
                        topic === d.id
                          ? "bg-gradient-to-r from-indigo-500 to-cyan-500 border-indigo-500/50 text-white shadow-md"
                          : "bg-white/5 border-transparent text-gray-400 hover:text-white"
                      }`}
                    >
                      {d.title}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={startSession}
              className="w-full btn-primary flex justify-center items-center py-3.5 px-4 rounded-xl text-xs font-semibold text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-poppins shrink-0"
            >
              Start Live Mock Interview
              <ArrowRight className="ml-2 w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
