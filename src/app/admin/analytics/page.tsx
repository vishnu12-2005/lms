"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { Cpu, ShieldCheck, Flame, BookOpen } from "lucide-react";

export default function AdminAnalyticsTelemetryPage() {
  const telemetryAPI = [
    { language: "NodeJS", runs: 2420 },
    { language: "Python 3", runs: 5890 },
    { language: "C++ 17", runs: 3140 },
    { language: "OpenJDK", runs: 1210 }
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8 w-full max-w-full">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-sora font-extrabold text-white flex items-center gap-2">
            <Cpu className="w-8 h-8 text-cyan-400" /> Platform Telemetry
          </h1>
          <p className="text-sm text-gray-400 font-poppins mt-1">Audit active sandboxed compilation languages, average response durations, and Gemini token costs.</p>
        </div>

        {/* Telemetry charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Chart Column */}
          <div className="glass-card p-6 rounded-2xl border border-white/5 lg:col-span-2 space-y-4">
            <h3 className="text-base font-sora font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-indigo-400" /> Sandboxed Compiler Language Traffic (Monthly)
            </h3>
            
            <div className="h-[280px] w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={telemetryAPI}>
                  <XAxis dataKey="language" stroke="#6B7280" fontSize={11} tickLine={false} />
                  <YAxis stroke="#6B7280" fontSize={11} tickLine={false} />
                  <Tooltip contentStyle={{ background: "#111827", borderColor: "#1F2937", borderRadius: "12px", fontSize: "12px" }} />
                  <Bar dataKey="runs" fill="#6366F1" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Telemetry Info Column */}
          <div className="glass-card p-6 rounded-2xl border border-white/5 space-y-6 lg:col-span-1 font-poppins">
            <h3 className="text-base font-sora font-bold text-white flex items-center gap-2">
              <Flame className="w-5 h-5 text-orange-400" /> API Costs Telemetry
            </h3>
            
            <div className="space-y-4 pt-2 text-xs text-gray-400 leading-relaxed">
              <div className="flex justify-between border-b border-white/5 pb-3">
                <span>Gemini API average time:</span>
                <span className="text-white font-bold">120ms</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-3">
                <span>Judge0 sandboxed execution:</span>
                <span className="text-white font-bold">45ms</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-3">
                <span>Database read/write telemetry:</span>
                <span className="text-white font-bold">15ms</span>
              </div>
              <p className="text-[10px] text-gray-500">
                Platform API execution channels operate securely under environment setups.
              </p>
            </div>
          </div>

        </div>
      </div>
    </DashboardLayout>
  );
}
