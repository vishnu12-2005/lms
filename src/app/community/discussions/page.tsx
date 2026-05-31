"use client";

import React from "react";
import Link from "next/link";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { MessageSquare, ArrowLeft, Plus } from "lucide-react";

export default function CommunityDiscussionsPage() {
  const threads = [
    { title: "React Suspense best practices in production SSR", author: "Dr. Thorne", category: "React Masters", replies: 12, date: "2 hours ago" },
    { title: "Mongoose database pre-save streak modeling checks", author: "Sarah Connor", category: "Database API", replies: 8, date: "1 day ago" },
    { title: "Two Sum algorithm optimal time complexity optimization", author: "Elena Rostova", category: "Algorithms", replies: 24, date: "2 days ago" }
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8 w-full max-w-full">
        {/* Header */}
        <div className="flex justify-between items-center">
          <Link href="/community" className="text-xs text-cyan-400 font-bold hover:text-cyan-300 inline-flex items-center gap-1.5 font-poppins">
            ← Back to Community
          </Link>
          <button
            onClick={() => alert("Creating new discussion thread...")}
            className="btn-primary px-4 py-2 rounded-xl text-xs font-semibold text-white font-poppins flex items-center gap-1.5 shrink-0"
          >
            <Plus className="w-3.5 h-3.5" /> New Thread
          </button>
        </div>

        <div>
          <h1 className="text-3xl font-sora font-extrabold text-white flex items-center gap-2">
            <MessageSquare className="w-8 h-8 text-indigo-400" /> Discussions Forum
          </h1>
          <p className="text-sm text-gray-400 font-poppins mt-1">Ask questions, share code optimization, and discuss engineering tracks.</p>
        </div>

        {/* List of discussions */}
        <div className="space-y-4 w-full max-w-4xl font-poppins">
          {threads.map((f, idx) => (
            <div key={idx} className="glass-card p-6 rounded-xl border border-white/5 flex justify-between items-center">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-extrabold uppercase px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400">
                    {f.category}
                  </span>
                  <span className="text-[10px] text-gray-500 font-mono">{f.date}</span>
                </div>
                <h4 className="text-sm sm:text-base font-bold text-white hover:text-cyan-400 transition-colors cursor-pointer">{f.title}</h4>
                <span className="text-[10px] text-gray-500">Started by: <strong className="text-white">{f.author}</strong></span>
              </div>
              <span className="text-xs font-bold text-cyan-400 shrink-0">{f.replies} Replies</span>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
