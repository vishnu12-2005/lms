"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { ArrowRight, Sparkles, Code2, Cpu, GraduationCap, FileCode, Briefcase, Play, Calendar, CheckCircle } from "lucide-react";

export default function FeaturesPage() {
  const features = [
    {
      title: "Interactive Coding Arena",
      desc: "Practice programming and execute algorithms in a sandbox loaded with automatic test assertions, time-complexity tracking, and multi-language capability powered by the Judge0 execution API.",
      icon: Code2,
      badge: "Sandbox IDE",
      color: "border-cyan-500/20 text-cyan-400"
    },
    {
      title: "Gemini AI Tutor Copilot",
      desc: "Get context-aware study planners, timed MCQ generation, audio mock interview modules, and instantaneous code audits tailored precisely to your speed of learning.",
      icon: Sparkles,
      badge: "LLM Powered",
      color: "border-purple-500/20 text-purple-400"
    },
    {
      title: "Granular Analytics & Streak Engines",
      desc: "Keep streaks alive, multiplier ranks, master competence ratios, and code complexity telemetry mapped beautifully with Recharts widgets.",
      icon: Cpu,
      badge: "Real-time Telemetry",
      color: "border-indigo-500/20 text-indigo-400"
    },
    {
      title: "Custom Study Planners",
      desc: "Enter your focus topic and available hours to immediately render customized, highly detailed weekly study roadmaps created on-demand.",
      icon: Calendar,
      badge: "RAG Curated",
      color: "border-pink-500/20 text-pink-400"
    },
    {
      title: "Stylized Certificates",
      desc: "Unlock beautiful credential certificates complete with verified cryptographic hash strings, direct print layouts, and QR-code badges for recruiters.",
      icon: GraduationCap,
      badge: "Recruiter Ready",
      color: "border-green-500/20 text-green-400"
    },
    {
      title: "Syllabus Architectures",
      desc: "For instructors, custom course builders loaded with section models, module creators, and direct media drop-zones linked securely.",
      icon: FileCode,
      badge: "Creator Engine",
      color: "border-yellow-500/20 text-yellow-400"
    }
  ];

  return (
    <div className="relative min-h-screen bg-brand-bg text-white overflow-x-hidden flex flex-col">
      <Navbar />

      {/* Decorative Blur Orbs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -z-10 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] bg-accent/10 rounded-full blur-[130px] -z-10 pointer-events-none" style={{ animationDelay: "3s" }} />

      <main className="flex-1 w-full max-w-full px-4 sm:px-6 lg:px-8 py-32 flex flex-col items-center">
        {/* Page Header */}
        <div className="text-center max-w-3xl mb-20">
          <span className="text-xs font-extrabold text-cyan-400 uppercase tracking-widest bg-cyan-400/10 px-4 py-2 rounded-full font-poppins">
            Feature Showcases
          </span>
          <h1 className="text-4xl sm:text-6xl font-sora font-extrabold text-white mt-6 leading-tight">
            Engineered For the <br />
            <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Next-Gen Developer
            </span>
          </h1>
          <p className="text-sm sm:text-base text-gray-400 font-poppins mt-4 leading-relaxed">
            Discover a standard-setting compilation of AI copilots, dynamic compiler workspaces, collaborative discussion feeds, and granular analytics dashboards built for real career growth.
          </p>
        </div>

        {/* Grid Systems */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-full px-4 sm:px-6 lg:px-8">
          {features.map((feat, idx) => (
            <div key={idx} className={`glass-card glass-card-hover p-8 rounded-2xl border ${feat.color} flex flex-col justify-between`}>
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-white shrink-0">
                    <feat.icon className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded bg-white/5 text-gray-400 font-poppins">
                    {feat.badge}
                  </span>
                </div>
                <h3 className="text-xl font-sora font-bold text-white mb-3">{feat.title}</h3>
                <p className="text-xs sm:text-sm text-gray-400 font-poppins leading-relaxed mb-6">{feat.desc}</p>
              </div>
              <Link href="/login" className="flex items-center gap-1.5 text-xs font-bold text-cyan-400 hover:text-cyan-300 transition-colors mt-auto font-poppins">
                Explore Feature
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-24 p-8 sm:p-12 rounded-2xl glass-card border border-indigo-500/20 text-center max-w-4xl w-full">
          <h2 className="text-3xl font-sora font-extrabold text-white mb-4">Experience NEXORA Today</h2>
          <p className="text-sm text-gray-400 font-poppins mb-8 max-w-xl mx-auto">
            Unlock interactive compilers, detailed modular syllabi, collaborative circles, and 24/7 AI tutor guidance.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/register" className="btn-primary w-full sm:w-auto px-8 py-3.5 rounded-xl font-poppins font-semibold text-white flex items-center justify-center gap-2">
              Start Free Account
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/about" className="btn-secondary w-full sm:w-auto px-8 py-3.5 rounded-xl font-poppins font-semibold text-gray-300 hover:text-white">
              Read Mission Story
            </Link>
          </div>
        </div>
      </main>

      <footer className="bg-brand-sec/80 border-t border-white/5 py-12 text-center text-xs text-gray-600">
        © 2026 NEXORA AI Inc. Master Skills. Build Software. Evolve Careers.
      </footer>
    </div>
  );
}
