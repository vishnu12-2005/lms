"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import {
  BookOpen,
  Award,
  TrendingUp,
  Flame,
  Code2,
  Bookmark,
  Sparkles,
  ArrowRight,
  PlayCircle,
  Download,
  ExternalLink,
  Target
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip
} from "recharts";

// Simulated Dashboard Mock Data
const MOCK_ENROLLED_COURSES = [
  {
    id: "course-1",
    title: "Full-Stack AI Application Development",
    thumbnail: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60",
    level: "advanced",
    category: "AI Engineering",
    progress: 73,
    completedLessons: 12,
    totalLessons: 16,
    xpGained: 1200
  },
  {
    id: "course-2",
    title: "Data Structures & Algorithms Masterclass",
    thumbnail: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=60",
    level: "intermediate",
    category: "Computer Science",
    progress: 45,
    completedLessons: 9,
    totalLessons: 20,
    xpGained: 650
  }
];

const MOCK_CERTIFICATES = [
  {
    id: "CERT-NX-8247",
    courseTitle: "Advanced Next.js App Router Architecture",
    issuedAt: "May 12, 2026",
    qrPlaceholder: "QR_VERIFY_NX8247"
  }
];

const MOCK_SOLVED_STATS = {
  total: 124,
  easy: 64,
  medium: 48,
  hard: 12,
  pointsGained: 3450
};

const MOCK_ACTIVITY_DATA = [
  { day: "Mon", solved: 2, xp: 120 },
  { day: "Tue", solved: 4, xp: 240 },
  { day: "Wed", solved: 1, xp: 60 },
  { day: "Thu", solved: 6, xp: 380 },
  { day: "Fri", solved: 3, xp: 180 },
  { day: "Sat", solved: 8, xp: 520 },
  { day: "Sun", solved: 5, xp: 300 }
];

export default function StudentDashboard() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"overview" | "courses" | "coding" | "certificates">("overview");
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("nexora_user");
    if (!storedUser) {
      router.push("/login");
    } else {
      try {
        const parsed = JSON.parse(storedUser);
        if (parsed.role === "instructor") {
          router.push("/admin");
        } else {
          setUser(parsed);
          setLoading(false);
        }
      } catch (e) {
        router.push("/login");
      }
    }
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-brand-bg flex justify-center items-center text-white font-poppins">
        <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Dynamic account-based data with high-fidelity defaults
  const enrolledCourses = user?.enrolledCourses && user.enrolledCourses.length > 0 
    ? user.enrolledCourses 
    : MOCK_ENROLLED_COURSES;

  const certificates = user?.certificates && user.certificates.length > 0 
    ? user.certificates 
    : MOCK_CERTIFICATES;

  const solvedStats = {
    total: user?.solved ?? MOCK_SOLVED_STATS.total,
    easy: user?.solvedStats?.easy ?? MOCK_SOLVED_STATS.easy,
    medium: user?.solvedStats?.medium ?? MOCK_SOLVED_STATS.medium,
    hard: user?.solvedStats?.hard ?? MOCK_SOLVED_STATS.hard,
    pointsGained: user?.xp ?? MOCK_SOLVED_STATS.pointsGained
  };

  const continueCourse = enrolledCourses[0] || MOCK_ENROLLED_COURSES[0];

  return (
    <div className="min-h-screen bg-brand-bg relative pt-24 pb-12">
      <Navbar />

      <main className="w-full mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        {/* Header Greeting Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <h1 className="text-3xl font-sora font-extrabold text-white">Welcome back, {user?.name || "Developer"}!</h1>
            <p className="text-sm text-gray-400 font-poppins mt-1">Track your progress, continue coding, and review recommendations.</p>
          </div>
          <div className="flex gap-4">
            <div className="glass-card px-5 py-3 rounded-xl flex items-center gap-3 border border-white/5 shadow-inner">
              <Flame className="w-6 h-6 text-orange-500 animate-pulse" />
              <div>
                <span className="text-[10px] text-gray-400 font-bold block uppercase tracking-widest">Active Streak</span>
                <span className="text-lg font-extrabold text-white">🔥 {user?.streak ?? 8} Days</span>
              </div>
            </div>
            <div className="glass-card px-5 py-3 rounded-xl flex items-center gap-3 border border-white/5">
              <Target className="w-6 h-6 text-cyan-400" />
              <div>
                <span className="text-[10px] text-gray-400 font-bold block uppercase tracking-widest">Total XP</span>
                <span className="text-lg font-extrabold text-cyan-400">✨ {(user?.xp ?? 5300).toLocaleString()} XP</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Selection */}
        <div className="flex gap-2 border-b border-white/5 pb-4 mb-8 overflow-x-auto">
          {[
            { id: "overview", name: "Overview", icon: BookOpen },
            { id: "courses", name: "My Courses", icon: PlayCircle },
            { id: "coding", name: "Coding Arena Stats", icon: Code2 },
            { id: "certificates", name: "Certificates", icon: Award }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-poppins font-medium text-sm transition-all duration-300 shrink-0 ${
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

        {/* Tab Content Panels */}
        {activeTab === "overview" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Overview Left Side */}
            <div className="lg:col-span-8 space-y-6">
              {/* Continue Learning Widget */}
              <div className="glass-card bg-brand-sec/60 p-6 rounded-2xl border border-white/5 border-l-4 border-l-primary flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-2xl">
                <div className="space-y-2 flex-1">
                  <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest bg-indigo-500/10 px-2.5 py-1 rounded-md">Continue Learning</span>
                  <h3 className="text-xl font-bold text-white mt-2">{continueCourse.title}</h3>
                  <p className="text-xs text-gray-400">Current Progress: {continueCourse.completedLessons} of {continueCourse.totalLessons} Lessons Completed</p>
                  <div className="w-full bg-white/5 rounded-full h-2 mt-4 overflow-hidden">
                    <div className="bg-gradient-to-r from-primary to-accent h-full rounded-full" style={{ width: `${continueCourse.progress}%` }} />
                  </div>
                </div>
                <Link
                  href="/dashboard/courses"
                  className="btn-primary px-6 py-3 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  Resume Lesson
                  <PlayCircle className="w-4 h-4" />
                </Link>
              </div>

              {/* Recommended Courses Grid */}
              <div>
                <h3 className="text-lg font-bold text-white mb-4">Recommended for You</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {enrolledCourses.map((course: any) => (
                    <div key={course.id} className="glass-card glass-card-hover rounded-2xl overflow-hidden border border-white/5">
                      <div className="h-40 bg-cover bg-center" style={{ backgroundImage: `url(${course.thumbnail})` }} />
                      <div className="p-5 space-y-3">
                        <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest bg-cyan-400/10 px-2 py-0.5 rounded-md">
                          {course.category}
                        </span>
                        <h4 className="text-base font-bold text-white leading-snug">{course.title}</h4>
                        <div className="flex justify-between items-center text-xs text-gray-400 pt-2 border-t border-white/5">
                          <span className="capitalize">{course.level} Level</span>
                          <span className="text-white font-bold">{course.progress}% Completed</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Overview Right Side */}
            <div className="lg:col-span-4 space-y-6">
              {/* AI Hub Advice Widget */}
              <div className="glass-card bg-indigo-950/20 p-6 rounded-2xl border border-indigo-500/20 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/10 rounded-full blur-xl pointer-events-none" />
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
                  <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">AI Tutor Insight</span>
                </div>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-poppins">
                  "I noticed you completed the modular MongoDB schemas. Let's head over to the AI quiz engine to practice advanced data aggregation."
                </p>
                <Link
                  href="/ai"
                  className="mt-6 w-full btn-primary py-2.5 rounded-xl text-xs font-bold text-white flex items-center justify-center gap-1.5"
                >
                  Ask AI Tutor
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Bookmark Links Panel */}
              <div className="glass-card p-5 rounded-2xl border border-white/5">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4 font-sora">Bookmarks</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-2.5 rounded-lg bg-white/5 hover:bg-white/10 transition-colors cursor-pointer">
                    <div className="flex items-center gap-2.5">
                      <Bookmark className="w-4 h-4 text-indigo-400" />
                      <span className="text-xs text-gray-300">CheatSheet: NextJS Dynamic Routes</span>
                    </div>
                    <ExternalLink className="w-3 h-3 text-gray-500" />
                  </div>
                  <div className="flex items-center justify-between p-2.5 rounded-lg bg-white/5 hover:bg-white/10 transition-colors cursor-pointer">
                    <div className="flex items-center gap-2.5">
                      <Bookmark className="w-4 h-4 text-cyan-400" />
                      <span className="text-xs text-gray-300">Problem: Two Sum (LeetCode)</span>
                    </div>
                    <ExternalLink className="w-3 h-3 text-gray-500" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "courses" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {enrolledCourses.map((course: any) => (
              <div key={course.id} className="glass-card glass-card-hover rounded-2xl overflow-hidden border border-white/5 flex flex-col justify-between">
                <div>
                  <div className="h-44 bg-cover bg-center" style={{ backgroundImage: `url(${course.thumbnail})` }} />
                  <div className="p-5 space-y-3">
                    <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest bg-indigo-500/10 px-2 py-0.5 rounded-md">
                      {course.category}
                    </span>
                    <h4 className="text-base font-bold text-white">{course.title}</h4>
                    <p className="text-xs text-gray-500">Duration: {course.completedLessons}/{course.totalLessons} Lessons</p>
                    <div className="w-full bg-white/5 rounded-full h-1.5 mt-3 overflow-hidden">
                      <div className="bg-indigo-500 h-full" style={{ width: `${course.progress}%` }} />
                    </div>
                  </div>
                </div>
                <div className="p-5 pt-0">
                  <Link
                    href={`/learning/${course.id}`}
                    className="w-full btn-secondary py-2.5 rounded-xl text-xs font-bold text-gray-300 hover:text-white flex items-center justify-center gap-2"
                  >
                    Resume Course
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "coding" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Stats Breakdown cards */}
            <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
              <div className="glass-card p-6 rounded-2xl border border-white/5 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-xs text-gray-400 font-bold uppercase tracking-widest font-sora">Problem Matrix Breakdown</span>
                  <div className="mt-6 space-y-4">
                    <div>
                      <div className="flex justify-between text-xs font-medium text-gray-300 mb-1.5">
                        <span>Easy ({solvedStats.easy} solved)</span>
                        <span className="text-green-400 font-bold">100% Mastered</span>
                      </div>
                      <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                        <div className="bg-green-500 h-full" style={{ width: "100%" }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs font-medium text-gray-300 mb-1.5">
                        <span>Medium ({solvedStats.medium} solved)</span>
                        <span className="text-yellow-400 font-bold">64% Completed</span>
                      </div>
                      <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                        <div className="bg-yellow-500 h-full" style={{ width: "64%" }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs font-medium text-gray-300 mb-1.5">
                        <span>Hard ({solvedStats.hard} solved)</span>
                        <span className="text-red-400 font-bold">25% Competence</span>
                      </div>
                      <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                        <div className="bg-red-500 h-full" style={{ width: "25%" }} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="pt-6 border-t border-white/5 flex justify-between items-center text-xs">
                  <span className="text-gray-500">Total Solved: {solvedStats.total}</span>
                  <span className="text-cyan-400 font-bold">{solvedStats.pointsGained.toLocaleString()} coding pts</span>
                </div>
              </div>
            </div>

            {/* Performance charts */}
            <div className="lg:col-span-7 glass-card p-6 rounded-2xl border border-white/5">
              <span className="text-xs text-gray-400 font-bold uppercase tracking-widest font-sora block mb-6">Activity Timeline (XP Gained)</span>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={MOCK_ACTIVITY_DATA}>
                    <defs>
                      <linearGradient id="colorXp" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366F1" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#6366F1" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="day" stroke="#4B5563" fontSize={11} tickLine={false} />
                    <YAxis stroke="#4B5563" fontSize={11} tickLine={false} />
                    <Tooltip contentStyle={{ background: "#111827", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "8px" }} />
                    <Area type="monotone" dataKey="xp" stroke="#6366F1" strokeWidth={2} fillOpacity={1} fill="url(#colorXp)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {activeTab === "certificates" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certificates.map((cert: any) => (
              <div key={cert.id} className="glass-card bg-indigo-950/10 p-6 rounded-2xl border border-white/5 flex flex-col justify-between gap-6 relative overflow-hidden">
                <div className="absolute top-[-20%] right-[-10%] w-44 h-44 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none" />
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-indigo-400">
                    <Award className="w-5 h-5" />
                    <span className="text-[10px] font-bold uppercase tracking-widest font-sora">Verified Certificate</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white leading-snug">{cert.courseTitle}</h4>
                    <p className="text-xs text-gray-500 mt-1">Issued At: {cert.issuedAt}</p>
                  </div>
                  <div className="text-[10px] text-gray-400 font-mono">
                    Certificate ID: {cert.id}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/5 flex items-center justify-between gap-4">
                  {/* Mock QR Verification image */}
                  <div className="w-16 h-16 bg-white p-1 rounded-lg flex items-center justify-center">
                    <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url(https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${cert.qrPlaceholder})` }} />
                  </div>
                  <button className="btn-secondary px-4 py-2.5 rounded-xl text-xs font-semibold text-gray-300 hover:text-white flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    Download PDF
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
