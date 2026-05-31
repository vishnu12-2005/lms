"use client";

import React from "react";
import Link from "next/link";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import { Shield, BookOpen, Users, TrendingUp, Cpu, Sparkles, ArrowRight } from "lucide-react";

export default function AdminDashboardPage() {
  const telemetryData = [
    { name: "Mon", users: 120, queries: 400 },
    { name: "Tue", users: 150, queries: 450 },
    { name: "Wed", users: 180, queries: 600 },
    { name: "Thu", users: 220, queries: 800 },
    { name: "Fri", users: 260, queries: 950 },
    { name: "Sat", users: 310, queries: 1100 },
    { name: "Sun", users: 340, queries: 1200 }
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8 w-full max-w-full">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-sora font-extrabold text-white flex items-center gap-2">
              <Shield className="w-8 h-8 text-cyan-400" /> Admin & Instructor Panel
            </h1>
            <p className="text-sm text-gray-400 font-poppins mt-1">Monitor registrations, compiler runs, course uploads, and RAG API performance indicators.</p>
          </div>
          <Link href="/admin/create-course" className="btn-primary px-5 py-2.5 rounded-xl text-xs font-semibold text-white font-poppins flex items-center gap-2 shrink-0">
            Publish New Course
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Global Statistics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 font-poppins">
          {[
            { label: "Active Enrolled Users", value: "👥 10,240", color: "text-cyan-400" },
            { label: "Active Syllabuses", value: "📚 14 Courses", color: "text-indigo-400" },
            { label: "Daily Sandboxed Solves", value: "💻 52,100", color: "text-green-400" },
            { label: "Gemini Tokens Fired", value: "🔥 2.4M", color: "text-orange-400" }
          ].map((item, idx) => (
            <div key={idx} className="glass-card p-5 rounded-2xl border border-white/5 space-y-2">
              <span className="text-[10px] text-gray-500 font-bold block uppercase tracking-wider">{item.label}</span>
              <span className={`text-xl sm:text-2xl font-bold ${item.color} block`}>{item.value}</span>
            </div>
          ))}
        </div>

        {/* Quick Links Menu */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-poppins">
          {[
            { name: "Manage Courses", href: "/admin/courses", desc: "List and edit syllabuses." },
            { name: "Create Course Draft", href: "/admin/create-course", desc: "Open dynamic uploader." },
            { name: "Cohorts Tracking", href: "/admin/students", desc: "Track user streak metrics." },
            { name: "Server Telemetry", href: "/admin/analytics", desc: "Audit API execution costs." }
          ].map((link, idx) => (
            <Link key={idx} href={link.href} className="glass-card p-5 rounded-xl border border-white/5 hover:scale-[1.02] duration-300 block space-y-2">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">{link.name}</h4>
              <p className="text-[10px] text-gray-400">{link.desc}</p>
            </Link>
          ))}
        </div>

        {/* Global Traffic Telemetry Charts */}
        <div className="glass-card p-6 rounded-2xl border border-white/5 space-y-4">
          <h3 className="text-base font-sora font-bold text-white flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-indigo-400" /> Platform API Volume & Signups (This Week)
          </h3>
          
          <div className="h-[280px] w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={telemetryData}>
                <defs>
                  <linearGradient id="userGlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366F1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#6B7280" fontSize={11} tickLine={false} />
                <YAxis stroke="#6B7280" fontSize={11} tickLine={false} />
                <Tooltip contentStyle={{ background: "#111827", borderColor: "#1F2937", borderRadius: "12px", fontSize: "12px" }} />
                <Area type="monotone" dataKey="queries" stroke="#6366F1" strokeWidth={2} fillOpacity={1} fill="url(#userGlow)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
