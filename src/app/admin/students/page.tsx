"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Users, Award, ShieldAlert, CheckCircle2, Star } from "lucide-react";

export default function AdminStudentsPage() {
  const studentsList = [
    { name: "Elena Rostova", email: "elena@nexora.ai", streak: 12, solved: 154, progress: 95 },
    { name: "David Chen", email: "david@nexora.ai", streak: 8, solved: 124, progress: 73 },
    { name: "Sarah Connor", email: "sarah@stripe.com", streak: 5, solved: 84, progress: 50 }
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8 w-full max-w-full">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-sora font-extrabold text-white flex items-center gap-2">
            <Users className="w-8 h-8 text-cyan-400" /> Students Cohort Tracker
          </h1>
          <p className="text-sm text-gray-400 font-poppins mt-1">Audit student enrollees, active streak multipliers, progress benchmarks, and telemetry profiles.</p>
        </div>

        {/* List Table */}
        <div className="glass-card rounded-2xl border border-white/5 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5 text-[10px] text-gray-400 font-extrabold uppercase font-poppins">
                  <th className="p-4 pl-6">Student Name</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Active Streak</th>
                  <th className="p-4">Compiler Solved</th>
                  <th className="p-4">Active Progress</th>
                  <th className="p-4 pr-6 text-right">Details</th>
                </tr>
              </thead>
              <tbody>
                {studentsList.map((st, idx) => (
                  <tr key={idx} className="border-b border-white/5 hover:bg-white/5 transition-all text-xs font-poppins">
                    <td className="p-4 pl-6 text-white font-bold">{st.name}</td>
                    <td className="p-4 text-gray-400">{st.email}</td>
                    <td className="p-4 text-orange-400 font-bold">🔥 {st.streak} Days</td>
                    <td className="p-4 text-cyan-400 font-semibold">{st.solved} Tasks</td>
                    <td className="p-4">
                      <div className="flex items-center gap-2 w-full max-w-[120px]">
                        <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-indigo-500 h-full rounded-full" style={{ width: `${st.progress}%` }} />
                        </div>
                        <span className="text-white font-bold">{st.progress}%</span>
                      </div>
                    </td>
                    <td className="p-4 pr-6 text-right">
                      <button
                        onClick={() => alert(`Reviewing telemetry profile: ${st.name}`)}
                        className="text-cyan-400 hover:text-cyan-300 font-semibold"
                      >
                        Telemetry Profile
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
