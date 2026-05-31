"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import {
  BarChart2,
  BookOpen,
  PlusCircle,
  Users,
  LineChart,
  FolderOpen,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Clock,
  Eye,
  CheckCircle
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip
} from "recharts";

// Simulated analytics data
const MOCK_ENGAGEMENT_DATA = [
  { month: "Jan", watchHours: 1200, users: 400 },
  { month: "Feb", watchHours: 2400, users: 650 },
  { month: "Mar", watchHours: 1800, users: 500 },
  { month: "Apr", watchHours: 3600, users: 980 },
  { month: "May", watchHours: 5400, users: 1450 }
];

export default function InstructorPanel() {
  const [activeTab, setActiveTab] = useState<"dashboard" | "create-course">("dashboard");

  // Course Creator Form States
  const [courseTitle, setCourseTitle] = useState("");
  const [courseDesc, setCourseDesc] = useState("");
  const [courseLevel, setCourseLevel] = useState("beginner");
  const [courseCat, setCourseCat] = useState("AI Engineering");
  const [modules, setModules] = useState<Array<{ title: string; lessons: number }>>([
    { title: "Module 1: Getting Started", lessons: 3 }
  ]);

  const [courseCreatedMsg, setCourseCreatedMsg] = useState(false);

  const handleAddModule = () => {
    setModules([...modules, { title: `Module ${modules.length + 1}: Lesson Title`, lessons: 2 }]);
  };

  const handleCreateCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!courseTitle.trim()) return;
    setCourseCreatedMsg(true);
    setTimeout(() => {
      setCourseCreatedMsg(false);
      setCourseTitle("");
      setCourseDesc("");
      setModules([{ title: "Module 1: Getting Started", lessons: 3 }]);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-brand-bg relative pt-24 pb-12">
      <Navbar />

      <main className="w-full mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        
        {/* Header greeting */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <h1 className="text-3xl font-sora font-extrabold text-white">Instructor Panel</h1>
            <p className="text-sm text-gray-400 font-poppins mt-1">Manage curriculum, analyze engagement metrics, and deploy new courses.</p>
          </div>
          <div className="flex gap-2">
            {[
              { id: "dashboard", name: "Analytical Console", icon: BarChart2 },
              { id: "create-course", name: "Course Architect", icon: PlusCircle }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-poppins font-medium text-sm transition-all duration-300 ${
                  activeTab === tab.id
                    ? "bg-indigo-600/20 border border-indigo-500/30 text-white"
                    : "bg-white/5 border border-transparent text-gray-400 hover:text-white hover:bg-white/10"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.name}
              </button>
            ))}
          </div>
        </div>

        {/* Tab content workspace */}
        {activeTab === "dashboard" && (
          <div className="space-y-8">
            
            {/* Stat Counters widgets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: "Total Students", value: "12,450", icon: Users, color: "text-cyan-400 bg-cyan-950/15" },
                { title: "Active Courses", value: "8 Courses", icon: BookOpen, color: "text-purple-400 bg-purple-950/15" },
                { title: "Watch Time", value: "14,400 hrs", icon: Clock, color: "text-indigo-400 bg-indigo-950/15" },
                { title: "Course Views", value: "54,200", icon: Eye, color: "text-pink-400 bg-pink-950/15" }
              ].map((stat, idx) => (
                <div key={idx} className="glass-card p-5 rounded-2xl border border-white/5 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest font-sora block">{stat.title}</span>
                    <span className="text-2xl font-extrabold text-white mt-1 block">{stat.value}</span>
                  </div>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.color}`}>
                    <stat.icon className="w-5 h-5" />
                  </div>
                </div>
              ))}
            </div>

            {/* Performance charts */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-8 glass-card p-6 rounded-2xl border border-white/5">
                <span className="text-xs text-gray-400 font-bold uppercase tracking-widest font-sora block mb-6">Monthly Watch Hours Engagement</span>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={MOCK_ENGAGEMENT_DATA}>
                      <XAxis dataKey="month" stroke="#4B5563" fontSize={11} tickLine={false} />
                      <YAxis stroke="#4B5563" fontSize={11} tickLine={false} />
                      <Tooltip contentStyle={{ background: "#111827", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "8px" }} />
                      <Bar dataKey="watchHours" fill="#6366F1" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="lg:col-span-4 glass-card p-6 rounded-2xl border border-white/5 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-cyan-400">
                    <Sparkles className="w-4 h-4 animate-pulse" />
                    <span className="text-xs font-bold uppercase tracking-widest font-sora">Student Retention Suggestion</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-poppins">
                    "AI Analysis shows students have a 15% bounce rate in Module 3 of LLM Foundations. Consider adding a smaller coding problem in Coding Arena to bridge the gap."
                  </p>
                </div>
                <button className="w-full btn-primary py-2.5 rounded-xl text-xs font-bold text-white flex items-center justify-center gap-1.5 mt-6">
                  Optimize Module Syllabus
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === "create-course" && (
          <div className="max-w-3xl mx-auto glass-card p-6 sm:p-8 rounded-2xl border border-white/5 shadow-2xl">
            <h2 className="text-lg font-bold text-white font-sora mb-6 flex items-center gap-2">
              <FolderOpen className="w-5 h-5 text-indigo-400" />
              Syllabus Course Architect
            </h2>

            {courseCreatedMsg && (
              <div className="mb-6 p-4 bg-green-500/10 border border-green-500/30 rounded-xl flex items-center gap-3 text-xs text-green-400">
                <CheckCircle className="w-5 h-5 shrink-0" />
                <span>Course successfully deployed to Nexora registry! Syncing Mongoose models...</span>
              </div>
            )}

            <form onSubmit={handleCreateCourse} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="text-[10px] text-gray-400 font-bold uppercase tracking-widest block mb-1.5">Course Title</label>
                  <input
                    type="text"
                    required
                    value={courseTitle}
                    onChange={(e) => setCourseTitle(e.target.value)}
                    placeholder="e.g. Docker Fundamentals"
                    className="w-full bg-brand-sec border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-gray-400 font-bold uppercase tracking-widest block mb-1.5">Category</label>
                  <input
                    type="text"
                    required
                    value={courseCat}
                    onChange={(e) => setCourseCat(e.target.value)}
                    className="w-full bg-brand-sec border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] text-gray-400 font-bold uppercase tracking-widest block mb-1.5">Course Level</label>
                <select
                  value={courseLevel}
                  onChange={(e) => setCourseLevel(e.target.value)}
                  className="bg-brand-sec border border-white/10 rounded-xl px-3 py-1.5 text-xs text-gray-300 focus:outline-none"
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] text-gray-400 font-bold uppercase tracking-widest block mb-1.5">Description Summary</label>
                <textarea
                  value={courseDesc}
                  onChange={(e) => setCourseDesc(e.target.value)}
                  placeholder="Master containerization concepts from absolute scratch..."
                  className="w-full h-32 bg-brand-sec border border-white/10 rounded-xl p-4 text-xs text-white focus:outline-none font-poppins"
                />
              </div>

              {/* Modules Syllabus builder list */}
              <div className="space-y-4 pt-4 border-t border-white/5">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest block">Syllabus Curriculum</span>
                  <button
                    type="button"
                    onClick={handleAddModule}
                    className="text-xs font-bold text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
                  >
                    <PlusCircle className="w-3.5 h-3.5" />
                    Add Module Block
                  </button>
                </div>

                <div className="space-y-3">
                  {modules.map((mod, idx) => (
                    <div key={idx} className="flex gap-4 items-center bg-white/5 p-3 rounded-xl border border-white/5">
                      <div className="w-8 h-8 rounded-full bg-indigo-500/10 text-indigo-400 font-bold flex items-center justify-center shrink-0 text-xs">
                        {idx + 1}
                      </div>
                      <input
                        type="text"
                        value={mod.title}
                        onChange={(e) => {
                          const updated = [...modules];
                          updated[idx].title = e.target.value;
                          setModules(updated);
                        }}
                        className="flex-1 bg-transparent border-none text-xs text-white outline-none focus:ring-0 p-0"
                      />
                      <span className="text-[10px] text-gray-500 font-mono shrink-0">{mod.lessons} Lessons</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="btn-primary w-full py-3 rounded-xl font-bold text-xs text-white flex items-center justify-center gap-1.5"
              >
                Create and Deploy Course
              </button>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}
