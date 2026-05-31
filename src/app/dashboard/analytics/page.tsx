"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar } from "recharts";
import { TrendingUp, Award, Clock, Flame, Code2 } from "lucide-react";

export default function StudentAnalyticsDashboard() {
  // Weekly coding problems solved
  const solvingData = [
    { name: "Mon", solved: 2 },
    { name: "Tue", solved: 4 },
    { name: "Wed", solved: 1 },
    { name: "Thu", solved: 6 },
    { name: "Fri", solved: 3 },
    { name: "Sat", solved: 5 },
    { name: "Sun", solved: 2 }
  ];

  // Topic competence metrics
  const competenceData = [
    { topic: "Arrays", score: 85 },
    { topic: "Linked Lists", score: 60 },
    { topic: "Sliding Window", score: 45 },
    { topic: "Binary Search", score: 30 }
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8 w-full max-w-full">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-sora font-extrabold text-white">Performance Telemetry</h1>
          <p className="text-sm text-gray-400 font-poppins mt-1">Review active streaks, language competencies, and space/time algorithm complexities.</p>
        </div>

        {/* Telemetry Numbers Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 font-poppins">
          {[
            { label: "Active Streak", value: "🔥 8 Days", color: "text-orange-400" },
            { label: "Compiler Solved", value: "💻 124 Tasks", color: "text-cyan-400" },
            { label: "Score Level", value: "🏆 Master", color: "text-indigo-400" },
            { label: "Daily Hours", value: "⏱️ 14.5 Hours", color: "text-green-400" }
          ].map((item, idx) => (
            <div key={idx} className="glass-card p-5 rounded-2xl border border-white/5 space-y-2">
              <span className="text-[10px] text-gray-500 font-bold block uppercase tracking-wider">{item.label}</span>
              <span className={`text-xl sm:text-2xl font-bold ${item.color} block`}>{item.value}</span>
            </div>
          ))}
        </div>

        {/* Recharts Grid System */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Chart 1: Solving Progress */}
          <div className="glass-card p-6 rounded-2xl border border-white/5 space-y-4">
            <h3 className="text-base font-sora font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-cyan-400" /> Solve Frequency (This Week)
            </h3>
            
            <div className="h-[250px] w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={solvingData}>
                  <defs>
                    <linearGradient id="solveGlow" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#06B6D4" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" stroke="#6B7280" fontSize={11} tickLine={false} />
                  <YAxis stroke="#6B7280" fontSize={11} tickLine={false} />
                  <Tooltip contentStyle={{ background: "#111827", borderColor: "#1F2937", borderRadius: "12px", fontSize: "12px" }} />
                  <Area type="monotone" dataKey="solved" stroke="#06B6D4" strokeWidth={2} fillOpacity={1} fill="url(#solveGlow)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 2: Competence Scores */}
          <div className="glass-card p-6 rounded-2xl border border-white/5 space-y-4">
            <h3 className="text-base font-sora font-bold text-white flex items-center gap-2">
              <Code2 className="w-5 h-5 text-indigo-400" /> Topic Master Scores (%)
            </h3>
            
            <div className="h-[250px] w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={competenceData}>
                  <XAxis dataKey="topic" stroke="#6B7280" fontSize={10} tickLine={false} />
                  <YAxis stroke="#6B7280" fontSize={11} tickLine={false} />
                  <Tooltip contentStyle={{ background: "#111827", borderColor: "#1F2937", borderRadius: "12px", fontSize: "12px" }} />
                  <Bar dataKey="score" fill="#6366F1" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>
      </div>
    </DashboardLayout>
  );
}
