"use client";

import React from "react";
import Link from "next/link";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { BookOpen, Play, CheckCircle, TrendingUp } from "lucide-react";

export default function StudentEnrolledCoursesPage() {
  const activeCourses = [
    {
      id: "fullstack-ai",
      title: "Full-Stack AI Application Development",
      progress: 73,
      desc: "Learn to build modern SaaS powered by RAG models, Vector databases, and Next.js server actions.",
      difficulty: "Advanced",
      rating: "4.9",
      nextModule: "Module 4: Mongoose Modeling & RAG Architecture"
    },
    {
      id: "nextjs-masters",
      title: "Next.js 16 Production Architectures",
      progress: 30,
      desc: "Master Server-Side Rendering, Static Site Generation, ISR layouts, middleware routing, and caching structures.",
      difficulty: "Intermediate",
      rating: "4.8",
      nextModule: "Module 2: Middleware and Protected Route Hierarchies"
    }
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8 w-full max-w-full">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-sora font-extrabold text-white">My Active Courses</h1>
          <p className="text-sm text-gray-400 font-poppins mt-1">Track your progress and resume active syllabus modules.</p>
        </div>

        {/* Catalog grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-full">
          {activeCourses.map((c) => (
            <div key={c.id} className="glass-card p-6 rounded-2xl border border-white/5 flex flex-col justify-between space-y-6">
              <div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded bg-indigo-500/10 text-indigo-400 font-poppins">
                    {c.difficulty}
                  </span>
                  <span className="text-xs text-yellow-400 font-bold font-poppins">⭐ {c.rating}</span>
                </div>
                <h3 className="text-xl font-sora font-bold text-white mb-2">{c.title}</h3>
                <p className="text-xs sm:text-sm text-gray-400 font-poppins leading-relaxed mb-6">{c.desc}</p>
                
                {/* Progress bar */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs font-poppins">
                    <span className="text-gray-500 font-semibold">{c.nextModule}</span>
                    <span className="text-white font-bold">{c.progress}%</span>
                  </div>
                  <div className="w-full bg-white/5 rounded-full h-2 overflow-hidden">
                    <div className="bg-gradient-to-r from-indigo-500 to-cyan-500 h-full rounded-full" style={{ width: `${c.progress}%` }} />
                  </div>
                </div>
              </div>

              <Link href={`/dashboard/course/${c.id}`} className="btn-primary w-full py-3 rounded-xl text-xs font-semibold text-white flex justify-center items-center gap-2 font-poppins">
                Resume Course
                <Play className="w-3.5 h-3.5 fill-current" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
