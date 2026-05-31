"use client";

import React, { useState } from "react";
import Link from "next/link";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Calendar, ArrowLeft, Plus, CheckCircle2, Clock } from "lucide-react";

export default function CommunityEventsPage() {
  const [registered, setRegistered] = useState<Record<number, boolean>>({});

  const events = [
    { id: 0, title: "Building a RAG Platform with Gemini API", date: "June 8, 2026", time: "18:00 UTC", host: "Dr. Adrian Thorne", desc: "A live step-by-step code-along crafting Mongoose vector collections, prompt template triggers, and compiler testing." },
    { id: 1, title: "Next.js 16 Segment Configurations Audit", date: "June 15, 2026", time: "15:00 UTC", host: "Sarah Jenkins", desc: "Understand ISR Segment cache settings, protected edge redirection middleware, and bundle optimization checks." }
  ];

  const handleRegister = (id: number) => {
    setRegistered((prev) => ({ ...prev, [id]: !prev[id] }));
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
            onClick={() => alert("Creating new event draft...")}
            className="btn-primary px-4 py-2 rounded-xl text-xs font-semibold text-white font-poppins flex items-center gap-1.5 shrink-0"
          >
            <Plus className="w-3.5 h-3.5" /> Plan Event
          </button>
        </div>

        <div>
          <h1 className="text-3xl font-sora font-extrabold text-white flex items-center gap-2">
            <Calendar className="w-8 h-8 text-indigo-400" /> Upcoming Events Calendar
          </h1>
          <p className="text-sm text-gray-400 font-poppins mt-1">Attend live software engineering workshops, host interactive QA cohorts, and build projects together.</p>
        </div>

        {/* Event grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-full">
          {events.map((ev) => (
            <div key={ev.id} className="glass-card p-6 rounded-2xl border border-white/5 flex flex-col justify-between space-y-6">
              <div className="space-y-3 font-poppins">
                <h3 className="text-lg font-bold text-white leading-snug">{ev.title}</h3>
                <div className="flex gap-4 text-[10px] text-gray-500 font-mono">
                  <span>📅 {ev.date}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3 text-cyan-400" /> {ev.time}</span>
                </div>
                <span className="text-[10px] text-indigo-400 font-bold block pt-1">Host: {ev.host}</span>
                <p className="text-xs text-gray-400 leading-relaxed pt-2">{ev.desc}</p>
              </div>

              <button
                onClick={() => handleRegister(ev.id)}
                className={`w-full py-2.5 rounded-xl text-xs font-semibold font-poppins flex justify-center items-center gap-1.5 ${
                  registered[ev.id]
                    ? "bg-green-500/10 border border-green-500/20 text-green-400"
                    : "btn-primary text-white"
                }`}
              >
                {registered[ev.id] ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" /> Registered
                  </>
                ) : (
                  <>Claim Free Slot</>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
