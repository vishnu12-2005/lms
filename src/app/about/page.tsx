"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { ArrowRight, Terminal, Database, Sparkles, Server } from "lucide-react";

export default function AboutPage() {
  const stackItems = [
    { title: "Next.js 16 (App Router)", desc: "Production-grade SSR/ISR React architecture providing extreme modular routing.", icon: Terminal },
    { title: "MongoDB Atlas", desc: "NoSQL document store managing user profiles, course collections, submissions.", icon: Database },
    { title: "Gemini AI Engine", desc: "Generative models delivering real-time study roadmaps and coding tutoring.", icon: Sparkles },
    { title: "Judge0 Compiler & Cloudinary", desc: "Isolated sandboxed runtime executing code alongside media assets.", icon: Server }
  ];

  return (
    <div className="relative min-h-screen bg-brand-bg text-white overflow-x-hidden flex flex-col">
      <Navbar />

      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -z-10 pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[450px] h-[450px] bg-accent/10 rounded-full blur-[130px] -z-10 pointer-events-none" style={{ animationDelay: "2.5s" }} />

      <main className="flex-1 w-full max-w-full px-4 sm:px-6 lg:px-8 py-32 flex flex-col items-center">
        {/* Section 1: Intro */}
        <div className="text-center max-w-3xl mb-20">
          <span className="text-xs font-extrabold text-cyan-400 uppercase tracking-widest bg-cyan-400/10 px-4 py-2 rounded-full font-poppins">
            Our Story & Tech Mission
          </span>
          <h1 className="text-4xl sm:text-6xl font-sora font-extrabold text-white mt-6 leading-tight">
            Evolving How the World <br />
            <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Learns to Code
            </span>
          </h1>
          <p className="text-sm sm:text-base text-gray-400 font-poppins mt-4 leading-relaxed">
            NEXORA was born from a simple belief: coding education should be interactive, immediate, and guided by deep intelligence. We merge traditional structured courses with real-time AI copilots.
          </p>
        </div>

        {/* Section 2: Architecture Stack */}
        <div className="w-full max-w-5xl px-4 mb-24">
          <h2 className="text-2xl sm:text-3xl font-sora font-extrabold text-white mb-12 text-center">
            The Enterprise Architecture Stack
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {stackItems.map((item, idx) => (
              <div key={idx} className="glass-card p-6 rounded-2xl border border-white/5 flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 shrink-0">
                  <item.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-sora font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-gray-400 font-poppins leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 3: Value Proposition */}
        <div className="glass-card border border-white/10 rounded-2xl p-8 sm:p-12 w-full max-w-4xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-lg">
            <h3 className="text-2xl font-sora font-bold text-white">Join the Nexora Cohort</h3>
            <p className="text-xs sm:text-sm text-gray-400 font-poppins leading-relaxed">
              Accelerate your developer skills with personal AI guidance and sandboxed compile executions. Take the path to master-level engineering today.
            </p>
          </div>
          <Link href="/register" className="btn-primary px-8 py-3.5 rounded-xl font-poppins font-semibold text-white flex items-center gap-2 whitespace-nowrap shrink-0">
            Get Started Free
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>

      <footer className="bg-brand-sec/80 border-t border-white/5 py-12 text-center text-xs text-gray-600">
        © 2026 NEXORA AI Inc. Master Skills. Build Software. Evolve Careers.
      </footer>
    </div>
  );
}
