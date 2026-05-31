"use client";

import React, { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Bookmark, Clock, ArrowRight, HelpCircle, CheckCircle, Award } from "lucide-react";

export default function StudentQuizzesDashboard() {
  const [activeQuiz, setActiveQuiz] = useState<number | null>(null);
  const [score, setScore] = useState<number | null>(null);
  const [selectedAns, setSelectedAns] = useState<number | null>(null);

  const quizzes = [
    {
      id: 0,
      title: "React Suspense & Data Fetching",
      course: "Next.js 16 Production Architectures",
      qCount: 5,
      duration: "10 Mins",
      difficulty: "Intermediate",
      rating: "4.8",
      question: "What is the primary purpose of React Suspense?",
      options: [
        "A) To intercept all state variables within child elements",
        "B) To show a loading fallback state while children are loading async data",
        "C) To prevent React components from compiling on Server-Side builds"
      ],
      correct: 1
    },
    {
      id: 1,
      title: "Mongoose Streaks schema model hooks",
      course: "Distributed Backend & API Engineering",
      qCount: 8,
      duration: "15 Mins",
      difficulty: "Advanced",
      rating: "4.9",
      question: "Which middleware hook is best to calculate streak modifiers in Mongoose?",
      options: [
        "A) pre('save')",
        "B) post('remove')",
        "C) pre('validate')"
      ],
      correct: 0
    }
  ];

  const handleSelectOption = (idx: number) => {
    setSelectedAns(idx);
  };

  const handleSubmit = (correctIdx: number) => {
    if (selectedAns === correctIdx) {
      setScore(100);
    } else {
      setScore(0);
    }
  };

  const handleReset = () => {
    setActiveQuiz(null);
    setScore(null);
    setSelectedAns(null);
  };

  return (
    <DashboardLayout>
      <div className="space-y-8 w-full max-w-full">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-sora font-extrabold text-white">Interactive Quizzes</h1>
          <p className="text-sm text-gray-400 font-poppins mt-1">Complete dynamic module checks to unlock verified course certificates.</p>
        </div>

        {activeQuiz !== null ? (
          <div className="glass-card p-8 rounded-2xl border border-indigo-500/20 max-w-2xl mx-auto space-y-6">
            {score !== null ? (
              <div className="text-center py-8 space-y-4">
                <Award className="w-16 h-16 text-yellow-400 mx-auto" />
                <h3 className="text-2xl font-sora font-bold text-white">Quiz Evaluation Completed</h3>
                <span className="text-3xl font-extrabold text-cyan-400 block font-poppins">Score: {score}%</span>
                <p className="text-xs text-gray-400 font-poppins max-w-xs mx-auto">
                  {score === 100 ? "Flawless work! This counts towards your verified certification credits." : "Good attempt. Practice arrays algorithm questions and try again!"}
                </p>
                <button
                  onClick={handleReset}
                  className="btn-primary px-8 py-2.5 rounded-xl text-xs font-semibold text-white font-poppins mt-4"
                >
                  Return to Dashboard
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex justify-between items-center border-b border-white/5 pb-4">
                  <h4 className="text-xs font-bold text-indigo-400 font-poppins">{quizzes[activeQuiz].course}</h4>
                  <span className="text-xs text-gray-500 font-poppins">Question 1 of 1</span>
                </div>
                
                <h3 className="text-lg font-sora font-bold text-white">{quizzes[activeQuiz].question}</h3>

                <div className="space-y-3 pt-2">
                  {quizzes[activeQuiz].options.map((opt, i) => (
                    <button
                      key={i}
                      onClick={() => handleSelectOption(i)}
                      className={`w-full text-left p-4 rounded-xl border font-poppins text-xs transition-all duration-300 ${
                        selectedAns === i
                          ? "bg-indigo-500/20 border-indigo-500/50 text-white"
                          : "bg-white/5 border-transparent text-gray-400 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>

                <div className="flex justify-between items-center pt-6 border-t border-white/5">
                  <button
                    onClick={handleReset}
                    className="text-xs font-semibold text-gray-400 hover:text-white font-poppins"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => handleSubmit(quizzes[activeQuiz].correct)}
                    disabled={selectedAns === null}
                    className="btn-primary px-6 py-2.5 rounded-xl text-xs font-semibold text-white font-poppins flex items-center gap-1.5 shrink-0"
                  >
                    Submit Quiz
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-full">
            {quizzes.map((q) => (
              <div key={q.id} className="glass-card p-6 rounded-2xl border border-white/5 flex flex-col justify-between space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded bg-indigo-500/10 text-indigo-400 font-poppins">
                      {q.difficulty}
                    </span>
                    <span className="text-xs text-yellow-400 font-bold font-poppins">⭐ {q.rating}</span>
                  </div>
                  <h3 className="text-lg font-sora font-bold text-white mb-2">{q.title}</h3>
                  <p className="text-xs text-gray-400 font-poppins leading-relaxed mb-6">{q.course}</p>
                </div>

                <div className="flex justify-between items-center mt-auto pt-4 border-t border-white/5 text-xs text-gray-500 font-poppins">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1"><HelpCircle className="w-3.5 h-3.5" /> {q.qCount} MCQs</span>
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {q.duration}</span>
                  </div>
                  <button
                    onClick={() => setActiveQuiz(q.id)}
                    className="text-xs font-bold text-cyan-400 flex items-center gap-1 hover:text-cyan-300"
                  >
                    Start Quiz
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
