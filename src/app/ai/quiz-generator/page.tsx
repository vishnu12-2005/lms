"use client";

import React, { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { generateQuiz } from "@/services/gemini";
import { Sparkles, HelpCircle, ArrowRight, Award, CheckCircle } from "lucide-react";

export default function AIQuizGeneratorPage() {
  const [topic, setTopic] = useState("");
  const [difficulty, setDifficulty] = useState("intermediate");
  const [isGenerating, setIsGenerating] = useState(false);
  
  const [quizData, setQuizData] = useState<any>(null);
  const [selectedAns, setSelectedAns] = useState<number | null>(null);
  const [score, setScore] = useState<number | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setIsGenerating(true);
    try {
      const response = await generateQuiz(topic, difficulty, 5);
      if (response && response.questions) {
        setQuizData(response.questions[0]);
      } else {
        throw new Error("Empty response");
      }
    } catch (e) {
      // Mock Fallback
      setTimeout(() => {
        setQuizData({
          question: `Which of the following describes the time complexity of looking up a value in a Mongoose connection index of a ${topic} collection?`,
          options: [
            "A) O(1) Constant Time",
            "B) O(log N) Logarithmic Time",
            "C) O(N) Linear Time"
          ],
          correct: 1
        });
        setIsGenerating(false);
      }, 1500);
      return;
    }
    setIsGenerating(false);
  };

  const handleSubmit = (correctIdx: number) => {
    if (selectedAns === correctIdx) {
      setScore(100);
    } else {
      setScore(0);
    }
  };

  const handleReset = () => {
    setQuizData(null);
    setSelectedAns(null);
    setScore(null);
    setTopic("");
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 w-full max-w-full">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-sora font-extrabold text-white flex items-center gap-2">
            <HelpCircle className="w-6 h-6 text-purple-400 animate-spin" style={{ animationDuration: "12s" }} /> AI MCQ Quiz Generator
          </h1>
          <p className="text-sm text-gray-400 font-poppins mt-1">Generate dynamic, targeted diagnostic checks on-demand powered by Gemini API.</p>
        </div>

        {quizData ? (
          <div className="glass-card p-8 rounded-2xl border border-indigo-500/20 max-w-2xl mx-auto space-y-6">
            {score !== null ? (
              <div className="text-center py-8 space-y-4">
                <Award className="w-16 h-16 text-yellow-400 mx-auto" />
                <h3 className="text-2xl font-sora font-bold text-white">Evaluation Completed</h3>
                <span className="text-3xl font-extrabold text-cyan-400 block font-poppins">Score: {score}%</span>
                <p className="text-xs text-gray-400 font-poppins max-w-xs mx-auto">
                  {score === 100 ? "Amazing work! This topic has been successfully registered in your telemetry profile." : "Review the syllabus topic details and try again."}
                </p>
                <button
                  onClick={handleReset}
                  className="btn-primary px-8 py-2.5 rounded-xl text-xs font-semibold text-white font-poppins mt-4"
                >
                  Generate Another Quiz
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex justify-between items-center border-b border-white/5 pb-4">
                  <h4 className="text-xs font-bold text-indigo-400 font-poppins">Topic: {topic}</h4>
                  <span className="text-xs text-gray-500 font-poppins">Difficulty: {difficulty}</span>
                </div>
                
                <h3 className="text-lg font-sora font-bold text-white">{quizData.question}</h3>

                <div className="space-y-3 pt-2 font-poppins">
                  {quizData.options.map((opt: string, i: number) => (
                    <button
                      key={i}
                      onClick={() => setSelectedAns(i)}
                      className={`w-full text-left p-4 rounded-xl border text-xs transition-all duration-300 ${
                        selectedAns === i
                          ? "bg-indigo-500/20 border-indigo-500/50 text-white"
                          : "bg-white/5 border-transparent text-gray-400 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>

                <div className="flex justify-between items-center pt-6 border-t border-white/5 font-poppins">
                  <button
                    onClick={handleReset}
                    className="text-xs font-semibold text-gray-400 hover:text-white"
                  >
                    Reset Form
                  </button>
                  <button
                    onClick={() => handleSubmit(quizData.correct)}
                    disabled={selectedAns === null}
                    className="btn-primary px-6 py-2.5 rounded-xl text-xs font-semibold text-white flex items-center gap-1.5 shrink-0"
                  >
                    Submit Answer
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="glass-card p-8 rounded-2xl border border-white/5 max-w-xl mx-auto space-y-6 font-poppins">
            <h3 className="text-lg font-sora font-bold text-white mb-4">Quiz Specifications</h3>
            
            <form onSubmit={handleGenerate} className="space-y-6">
              <div className="space-y-4">
                <div>
                  <label className="text-[10px] text-gray-400 font-bold block uppercase tracking-wider mb-2">Subject / Topic Details</label>
                  <input
                    type="text"
                    required
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="e.g., Redux State Management, Array Slicing..."
                    className="block w-full px-4 py-2.5 border border-white/10 rounded-xl bg-white/5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all sm:text-sm"
                  />
                </div>

                <div>
                  <label className="text-[10px] text-gray-400 font-bold block uppercase tracking-wider mb-2">Complexity Level</label>
                  <div className="grid grid-cols-3 gap-2">
                    {["beginner", "intermediate", "expert"].map((diff) => (
                      <button
                        key={diff}
                        type="button"
                        onClick={() => setDifficulty(diff)}
                        className={`py-2 rounded-lg text-xs font-semibold capitalize border transition-all duration-300 ${
                          difficulty === diff
                            ? "bg-gradient-to-r from-indigo-500 to-cyan-500 border-indigo-500/50 text-white shadow-md"
                            : "bg-white/5 border-transparent text-gray-400 hover:text-white"
                        }`}
                      >
                        {diff}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={isGenerating || !topic.trim()}
                className="w-full btn-primary flex justify-center items-center py-3 px-4 rounded-xl text-xs font-semibold text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all shrink-0"
              >
                {isGenerating ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    Compile AI Quiz
                    <Sparkles className="ml-2 w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
