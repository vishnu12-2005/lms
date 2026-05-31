"use client";

import React, { useState } from "react";
import Link from "next/link";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Search, Trophy, CheckCircle, HelpCircle, Code2, ArrowRight } from "lucide-react";

export default function CodingArenaDashboard() {
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("all");

  const problems = [
    { id: "two-sum", title: "1. Two Sum", difficulty: "Easy", category: "Arrays", solved: true, acceptance: "50.1%" },
    { id: "add-two-numbers", title: "2. Add Two Numbers", difficulty: "Medium", category: "Linked Lists", solved: false, acceptance: "41.2%" },
    { id: "longest-substring", title: "3. Longest Substring Without Repeating Characters", difficulty: "Medium", category: "Sliding Window", solved: false, acceptance: "33.8%" },
    { id: "median-two-arrays", title: "4. Median of Two Sorted Arrays", difficulty: "Hard", category: "Binary Search", solved: false, acceptance: "38.5%" }
  ];

  const leaderboard = [
    { rank: 1, name: "Dr. Adrian Thorne", score: 2890, avatar: "AT" },
    { rank: 2, name: "Elena Rostova", score: 2450, avatar: "ER" },
    { rank: 3, name: "David Chen", score: 2120, avatar: "DC" }
  ];

  const filteredProblems = problems.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase());
    const matchesDiff = difficulty === "all" || p.difficulty.toLowerCase() === difficulty;
    return matchesSearch && matchesDiff;
  });

  return (
    <DashboardLayout>
      <div className="space-y-8 w-full max-w-full">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-sora font-extrabold text-white">Algorithms & Data Structures</h1>
            <p className="text-sm text-gray-400 font-poppins mt-1">Practice interview questions compiled securely in real-time sandboxes.</p>
          </div>
          <div className="flex items-center gap-3 bg-white/5 px-4 py-2 border border-white/5 rounded-xl shrink-0">
            <Trophy className="w-5 h-5 text-yellow-400" />
            <span className="text-xs text-white font-bold font-poppins">Score: 1,240 XP</span>
          </div>
        </div>

        {/* Content Split Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Problem Table Column */}
          <div className="lg:col-span-8 space-y-6">
            {/* Filter toolbar */}
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="relative flex-1 w-full">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-500" />
                </div>
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search algorithms..."
                  className="block w-full pl-10 pr-3 py-2.5 border border-white/10 rounded-xl bg-white/5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all sm:text-sm font-poppins"
                />
              </div>

              <div className="flex gap-2 shrink-0">
                {["all", "easy", "medium", "hard"].map((diff) => (
                  <button
                    key={diff}
                    onClick={() => setDifficulty(diff)}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold font-poppins border transition-all duration-300 capitalize ${
                      difficulty === diff
                        ? "bg-gradient-to-r from-indigo-500 to-cyan-500 border-indigo-500/50 text-white"
                        : "bg-white/5 border-transparent text-gray-400 hover:text-white"
                    }`}
                  >
                    {diff}
                  </button>
                ))}
              </div>
            </div>

            {/* List panel */}
            <div className="glass-card rounded-2xl border border-white/5 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/5 text-[10px] text-gray-400 font-extrabold uppercase font-poppins">
                      <th className="p-4 pl-6">Status</th>
                      <th className="p-4">Title</th>
                      <th className="p-4">Difficulty</th>
                      <th className="p-4">Acceptance</th>
                      <th className="p-4">Category</th>
                      <th className="p-4 pr-6 text-right">Run</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProblems.map((prob) => (
                      <tr key={prob.id} className="border-b border-white/5 hover:bg-white/5 transition-all text-xs font-poppins">
                        <td className="p-4 pl-6">
                          {prob.solved ? (
                            <CheckCircle className="w-5 h-5 text-green-400" />
                          ) : (
                            <HelpCircle className="w-5 h-5 text-gray-600" />
                          )}
                        </td>
                        <td className="p-4 text-white font-bold">{prob.title}</td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            prob.difficulty === "Easy" ? "bg-green-500/10 text-green-400" :
                            prob.difficulty === "Medium" ? "bg-yellow-500/10 text-yellow-400" :
                            "bg-red-500/10 text-red-400"
                          }`}>
                            {prob.difficulty}
                          </span>
                        </td>
                        <td className="p-4 text-gray-400">{prob.acceptance}</td>
                        <td className="p-4 text-gray-500">{prob.category}</td>
                        <td className="p-4 pr-6 text-right">
                          <Link href={`/problem/${prob.id}`} className="text-cyan-400 hover:text-cyan-300 font-semibold inline-flex items-center gap-1">
                            Solve <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Right Sidebar Leaderboard Column */}
          <div className="lg:col-span-4 space-y-6">
            <div className="glass-card p-6 rounded-2xl border border-white/5 space-y-6">
              <h3 className="text-base font-sora font-bold text-white flex items-center gap-2">
                <Trophy className="w-5 h-5 text-yellow-400" />
                Monthly Leaderboard
              </h3>
              <div className="space-y-4 pt-2">
                {leaderboard.map((item) => (
                  <div key={item.rank} className="flex justify-between items-center p-3 bg-white/5 border border-white/5 rounded-xl font-poppins">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold text-gray-500">#{item.rank}</span>
                      <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-400 to-indigo-500 flex items-center justify-center font-bold text-white text-[10px]">
                        {item.avatar}
                      </div>
                      <span className="text-xs font-bold text-white">{item.name}</span>
                    </div>
                    <span className="text-xs font-bold text-indigo-400">{item.score} XP</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </DashboardLayout>
  );
}
