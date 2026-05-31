"use client";

import React from "react";
import Link from "next/link";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { MessageSquare, Users, Calendar, ArrowRight, Star } from "lucide-react";

export default function CommunityDashboardMainPage() {
  const feeds = [
    { title: "React Suspense best practices in production SSR", author: "Dr. Thorne", category: "React Masters", replies: 12 },
    { title: "Mongoose database pre-save streak modeling checks", author: "Sarah Connor", category: "Database API", replies: 8 }
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8 w-full max-w-full">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-sora font-extrabold text-white">Community Workspace</h1>
          <p className="text-sm text-gray-400 font-poppins mt-1">Join developer study cohorts, attend webinar events, and share answers in support threads.</p>
        </div>

        {/* Global Feeds split panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Active discussions feed */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-sora font-bold text-white flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-cyan-400" /> Active Discussions Feed
              </h3>
              <Link href="/community/discussions" className="text-xs text-indigo-400 hover:text-indigo-300 font-bold font-poppins inline-flex items-center gap-1">
                Open Discussions Q&A <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="space-y-4">
              {feeds.map((f, idx) => (
                <div key={idx} className="glass-card p-5 rounded-xl border border-white/5 flex justify-between items-center font-poppins">
                  <div className="space-y-2">
                    <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400">
                      {f.category}
                    </span>
                    <h4 className="text-sm font-bold text-white">{f.title}</h4>
                    <span className="text-[10px] text-gray-500">Started by: <strong className="text-white">{f.author}</strong></span>
                  </div>
                  <span className="text-xs font-bold text-cyan-400 shrink-0">{f.replies} Replies</span>
                </div>
              ))}
            </div>
          </div>

          {/* Collaborative Cohorts sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div className="glass-card p-6 rounded-2xl border border-white/5 space-y-6">
              <h3 className="text-base font-sora font-bold text-white flex items-center gap-2">
                <Users className="w-5 h-5 text-indigo-400" /> Active Study Cohorts
              </h3>
              
              <div className="space-y-3 font-poppins pt-2">
                {[
                  { name: "LeetCode Algorithm 75", enrollees: 420 },
                  { name: "Next.js Architecture Mastery", enrollees: 280 }
                ].map((cohort, idx) => (
                  <div key={idx} className="p-3.5 bg-white/5 border border-white/5 rounded-xl flex justify-between items-center">
                    <div>
                      <h4 className="text-xs font-bold text-white">{cohort.name}</h4>
                      <span className="text-[10px] text-gray-500 mt-1 block">{cohort.enrollees} Members</span>
                    </div>
                    <Link href="/community/groups" className="text-xs font-bold text-cyan-400 hover:text-cyan-300">
                      Join
                    </Link>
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
