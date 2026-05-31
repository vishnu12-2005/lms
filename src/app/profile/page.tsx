"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Award, Code2, Globe, Sparkles, TrendingUp } from "lucide-react";

export default function ProfilePage() {
  const profile = {
    name: "Alex Dev",
    role: "Full-Stack AI Developer Student",
    bio: "Passionate developer mastering distributed systems, cloud computing, and RAG architectures. Building clean solutions step-by-step.",
    streak: 8,
    solved: 124,
    rank: "Master",
    skills: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB", "Node.js", "Python"],
    certs: [
      { id: "NX-AIP-7023", title: "Generative AI Developer Certification", date: "May 2026" },
      { id: "NX-NJS-5421", title: "Next.js Production Architectures", date: "April 2026" }
    ]
  };

  return (
    <DashboardLayout>
      <div className="space-y-8 w-full max-w-full">
        {/* Profile Card */}
        <div className="glass-card p-8 rounded-2xl border border-white/10 flex flex-col md:flex-row items-center md:items-start gap-8 relative overflow-hidden">
          {/* Avatar */}
          <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-cyan-400 to-indigo-500 flex items-center justify-center font-bold text-white text-3xl shrink-0 select-none shadow-xl shadow-indigo-500/10">
            AD
          </div>

          <div className="space-y-4 flex-1 text-center md:text-left">
            <div>
              <h1 className="text-3xl font-sora font-extrabold text-white">{profile.name}</h1>
              <p className="text-xs sm:text-sm text-cyan-400 font-semibold font-poppins mt-1">{profile.role}</p>
            </div>
            <p className="text-xs sm:text-sm text-gray-400 font-poppins leading-relaxed max-w-xl mx-auto md:mx-0">
              {profile.bio}
            </p>
            <div className="flex justify-center md:justify-start gap-4 text-gray-400">
              <a href="#" className="hover:text-white transition-colors"><Globe className="w-5 h-5" /></a>
              <a href="#" className="hover:text-white transition-colors">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 gap-4 w-full md:w-auto shrink-0 font-poppins">
            <div className="bg-white/5 p-4 rounded-xl border border-white/5 text-center min-w-[100px]">
              <span className="text-[10px] text-gray-400 font-bold block uppercase tracking-wider">Streak</span>
              <span className="text-2xl font-bold text-orange-400 mt-1 block">🔥 {profile.streak} Days</span>
            </div>
            <div className="bg-white/5 p-4 rounded-xl border border-white/5 text-center min-w-[100px]">
              <span className="text-[10px] text-gray-400 font-bold block uppercase tracking-wider">Solved</span>
              <span className="text-2xl font-bold text-cyan-400 mt-1 block">💻 {profile.solved}</span>
            </div>
          </div>
        </div>

        {/* Skills & Badges */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Skills */}
          <div className="glass-card p-6 rounded-2xl border border-white/5 space-y-4 md:col-span-1">
            <h3 className="text-lg font-sora font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              Verified Skills
            </h3>
            <div className="flex flex-wrap gap-2 pt-2">
              {profile.skills.map((skill, i) => (
                <span key={i} className="px-3 py-1.5 rounded-lg bg-white/5 text-xs text-gray-300 font-medium font-poppins">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Certificates Shelf */}
          <div className="glass-card p-6 rounded-2xl border border-white/5 space-y-4 md:col-span-2">
            <h3 className="text-lg font-sora font-bold text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-cyan-400" />
              Earned Certifications
            </h3>
            <div className="space-y-3 pt-2">
              {profile.certs.map((cert) => (
                <div key={cert.id} className="flex justify-between items-center p-4 bg-white/5 border border-white/5 rounded-xl">
                  <div>
                    <h4 className="text-sm font-bold text-white">{cert.title}</h4>
                    <span className="text-[10px] text-gray-500 font-mono mt-1 block">ID: {cert.id}</span>
                  </div>
                  <span className="text-[10px] text-indigo-400 font-bold font-poppins">{cert.date}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
