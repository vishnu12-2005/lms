"use client";

import React, { useState } from "react";
import Link from "next/link";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Users, ArrowLeft, Plus, CheckCircle2 } from "lucide-react";

export default function CommunityGroupsPage() {
  const [joined, setJoined] = useState<Record<number, boolean>>({});

  const cohorts = [
    { id: 0, name: "LeetCode Algorithm 75", enrollees: 420, desc: "A cohort targeting daily solves of the top 75 intermediate algorithms." },
    { id: 1, name: "Next.js Architecture Mastery", enrollees: 280, desc: "Explore caching segments, Edge middleware deployment, and secure API layers." },
    { id: 2, name: "Generative AI Hackers", enrollees: 195, desc: "Build SaaS RAG ecosystems, Vector embeddings searches, and prompt engineering." }
  ];

  const handleJoin = (id: number) => {
    setJoined((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <DashboardLayout>
      <div className="space-y-8 w-full max-w-full">
        {/* Header */}
        <div className="flex justify-between items-center">
          <Link href="/community" className="text-xs text-cyan-400 font-bold hover:text-cyan-300 inline-flex items-center gap-1.5 font-poppins">
            ← Back to Community
          </Link>
          <button
            onClick={() => alert("Creating new study group...")}
            className="btn-primary px-4 py-2 rounded-xl text-xs font-semibold text-white font-poppins flex items-center gap-1.5 shrink-0"
          >
            <Plus className="w-3.5 h-3.5" /> Create Group
          </button>
        </div>

        <div>
          <h1 className="text-3xl font-sora font-extrabold text-white flex items-center gap-2">
            <Users className="w-8 h-8 text-indigo-400" /> Study Cohorts
          </h1>
          <p className="text-sm text-gray-400 font-poppins mt-1">Join specialized cohorts to study together, audit each other's code, and maintain active streak multipliers.</p>
        </div>

        {/* Cohort list */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-full">
          {cohorts.map((cohort) => (
            <div key={cohort.id} className="glass-card p-6 rounded-2xl border border-white/5 flex flex-col justify-between space-y-6">
              <div className="space-y-3 font-poppins">
                <h3 className="text-lg font-bold text-white">{cohort.name}</h3>
                <span className="text-[10px] text-indigo-400 font-bold font-mono block">{cohort.enrollees} Members Active</span>
                <p className="text-xs text-gray-400 leading-relaxed pt-2">{cohort.desc}</p>
              </div>

              <button
                onClick={() => handleJoin(cohort.id)}
                className={`w-full py-2.5 rounded-xl text-xs font-semibold font-poppins flex justify-center items-center gap-1.5 ${
                  joined[cohort.id]
                    ? "bg-green-500/10 border border-green-500/20 text-green-400"
                    : "btn-primary text-white"
                }`}
              >
                {joined[cohort.id] ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" /> Enrolled Cohort
                  </>
                ) : (
                  <>Join Cohort Group</>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
