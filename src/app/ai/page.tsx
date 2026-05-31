"use client";

import React from "react";
import Link from "next/link";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Sparkles, MessageSquare, BookOpen, Calendar, HelpCircle, Code2, ArrowRight } from "lucide-react";

export default function AIWorkbenchDashboard() {
  const assistants = [
    {
      href: "/ai/tutor",
      title: "Interactive AI Tutor",
      desc: "Get instantly unstuck with personal AI mentors rendering explanations and code suggestions 24/7.",
      icon: MessageSquare,
      color: "border-cyan-500/20 text-cyan-400"
    },
    {
      href: "/ai/quiz-generator",
      title: "MCQ Quiz Generator",
      desc: "Evaluate your level through dynamically generated AI assessments on customizable programming topics.",
      icon: HelpCircle,
      color: "border-purple-500/20 text-purple-400"
    },
    {
      href: "/ai/study-planner",
      title: "Dynamic Study Planner",
      desc: "Input your learning goals and custom timeline to immediately compile week-by-week roadmaps.",
      icon: Calendar,
      color: "border-indigo-500/20 text-indigo-400"
    },
    {
      href: "/ai/interview-coach",
      title: "Technical Interview Coach",
      desc: "Practice software engineering interviews with real-time feedback and scored reviews.",
      icon: BookOpen,
      color: "border-pink-500/20 text-pink-400"
    },
    {
      href: "/ai/code-review",
      title: "Sandboxed Code Reviewer",
      desc: "Paste algorithm files to review time/space complexities and secure syntax practices.",
      icon: Code2,
      color: "border-green-500/20 text-green-400"
    }
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8 w-full max-w-full">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-sora font-extrabold text-white flex items-center gap-2.5">
            <Sparkles className="w-8 h-8 text-cyan-400 animate-pulse" /> AI Workbench Copilots
          </h1>
          <p className="text-sm text-gray-400 font-poppins mt-1">Unlock five state-of-the-art developer assistants built to accelerate your learning.</p>
        </div>

        {/* Grid panel */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-full">
          {assistants.map((ast, idx) => (
            <div key={idx} className={`glass-card glass-card-hover p-6 rounded-2xl border ${ast.color} flex flex-col justify-between`}>
              <div>
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 text-white shrink-0">
                  <ast.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-sora font-bold text-white mb-2">{ast.title}</h3>
                <p className="text-xs sm:text-sm text-gray-400 font-poppins leading-relaxed mb-6">{ast.desc}</p>
              </div>
              <Link href={ast.href} className="text-xs font-bold text-cyan-400 flex items-center gap-1 hover:text-cyan-300 font-poppins mt-auto">
                Open Assistant
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
