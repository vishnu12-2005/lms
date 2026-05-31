"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { BrandLogoIcon } from "@/components/ui/BrandLogo";
import {
  ArrowRight,
  Code2,
  Terminal,
  Cpu,
  GraduationCap,
  Sparkles,
  BookOpen,
  CheckCircle,
  FileCode,
  Calendar,
  Briefcase,
  Play,
  Share2,
  Lock,
  Search,
  MessageSquare
} from "lucide-react";

// --- SLOT MACHINE STATISTICS COUNTER COMPONENT ---
function RollingStat({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2500; // ms
    const increment = target / (duration / 30);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 30);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <span className="font-sora font-extrabold text-4xl sm:text-5xl bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function LandingPage() {
  const router = useRouter();
  const [loadingUser, setLoadingUser] = useState(true);
  // AI Pulse spark states
  const [sparks, setSparks] = useState<Array<{ id: number; x: number; y: number; delay: number }>>([]);
  const [activeTab, setActiveTab] = useState<"tutor" | "quiz" | "planner" | "coach">("tutor");
  const [codeLang, setCodeLang] = useState<"javascript" | "python" | "cpp" | "java">("javascript");

  // Simulated code templates
  const codeTemplates = {
    javascript: `// Task: Two Sum\nfunction twoSum(nums, target) {\n    const map = new Map();\n    for (let i = 0; i < nums.length; i++) {\n        const diff = target - nums[i];\n        if (map.has(diff)) {\n            return [map.get(diff), i];\n        }\n        map.set(nums[i], i);\n    }\n    return [];\n}`,
    python: `# Task: Two Sum\ndef two_sum(nums, target):\n    lookup = {}\n    for i, num in enumerate(nums):\n        diff = target - num\n        if diff in lookup:\n            return [lookup[diff], i]\n        lookup[num] = i\n    return []`,
    cpp: `// Task: Two Sum\nvector<int> twoSum(vector<int>& nums, int target) {\n    unordered_map<int, int> map;\n    for (int i = 0; i < nums.size(); ++i) {\n        int diff = target - nums[i];\n        if (map.count(diff)) {\n            return {map[diff], i};\n        }\n        map[nums[i]] = i;\n    }\n    return {};\n}`,
    java: `// Task: Two Sum\npublic int[] twoSum(int[] nums, int target) {\n    Map<Integer, Integer> map = new HashMap<>();\n    for (int i = 0; i < nums.length; i++) {\n        int diff = target - nums[i];\n        if (map.containsKey(diff)) {\n            return new int[] { map.get(diff), i };\n        }\n        map.put(nums[i], i);\n    }\n    return new int[0];\n}`
  };

  useEffect(() => {
    // Check if user session exists and redirect
    const storedUser = localStorage.getItem("nexora_user");
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        if (parsed.role === "instructor") {
          router.push("/admin");
        } else {
          router.push("/dashboard");
        }
      } catch (e) {
        setLoadingUser(false);
      }
    } else {
      setLoadingUser(false);
    }
  }, [router]);

  useEffect(() => {
    // Generate static floating circuit sparks dynamically
    const items = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      x: Math.random() * 200 - 100,
      y: Math.random() * -200 - 50,
      delay: Math.random() * 4
    }));
    setSparks(items);
  }, []);

  if (loadingUser) {
    return (
      <div className="min-h-screen bg-brand-bg flex justify-center items-center text-white font-poppins">
        <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-brand-bg overflow-x-hidden">
      <Navbar />

      {/* BACKGROUND ORBS & GLOW */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full w-full h-[600px] overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] animate-pulse-glow" />
        <div className="absolute top-[10%] right-1/4 w-[450px] h-[450px] bg-secondary/15 rounded-full blur-[130px] animate-pulse-glow" style={{ animationDelay: "2s" }} />
        <div className="absolute top-[30%] left-[40%] w-[350px] h-[350px] bg-accent/10 rounded-full blur-[100px] animate-pulse-glow" style={{ animationDelay: "4s" }} />
      </div>

      {/* ================= SECTION 1 - HERO ================= */}
      <section className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 w-full mx-auto flex flex-col items-center justify-center text-center relative">
        {/* Decorative sparks */}
        {sparks.map((spark) => (
          <div
            key={spark.id}
            className="spark"
            style={{
              left: `calc(50% + ${spark.x}px)`,
              top: `calc(50% + ${spark.y}px)`,
              animationDelay: `${spark.delay}s`,
              "--x": `${spark.x * 1.5}px`,
              "--y": `${spark.y * 1.5}px`
            } as any}
          />
        ))}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative inline-flex items-center justify-center mb-6"
        >
          {/* Logo Font Header */}
          <div className="animate-float flex flex-col items-center">
            <BrandLogoIcon size="xl" className="filter drop-shadow-[0_0_30px_rgba(99,102,241,0.3)] mb-4" />
            <h1
              className="text-6xl sm:text-8xl font-black tracking-widest font-sora bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent"
              style={{ fontFamily: "var(--font-sora)" }}
            >
              NEX
              <span className="text-cyan-400 relative">
                X
              </span>
              ORA
            </h1>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-3xl sm:text-5xl font-sora font-extrabold tracking-tight text-white mb-6 leading-tight">
            Master Skills <br className="sm:hidden" />
            <span className="bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
              with AI-Powered Learning
            </span>
          </h2>
          <p className="text-base sm:text-lg text-gray-400 font-poppins max-w-xl mx-auto mb-8">
            Interactive Courses, LeetCode-style Coding Arena, customized AI Study Planners, and personal AI Tutors.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link
              href="/dashboard"
              className="btn-primary w-full sm:w-auto px-8 py-3.5 rounded-xl font-poppins font-semibold text-white flex items-center justify-center gap-2"
            >
              Get Started
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/dashboard"
              className="btn-secondary w-full sm:w-auto px-8 py-3.5 rounded-xl font-poppins font-semibold text-gray-300 hover:text-white flex items-center justify-center gap-2"
            >
              Explore Courses
            </Link>
          </div>
        </motion.div>

        {/* Floating Mockup Dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="w-full max-w-5xl rounded-2xl glass-card overflow-hidden p-1.5 shadow-2xl"
        >
          <div className="bg-brand-sec/80 rounded-xl p-4 sm:p-6 text-left border border-white/5">
            <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500" />
                <span className="w-3 h-3 rounded-full bg-yellow-500" />
                <span className="w-3 h-3 rounded-full bg-green-500" />
                <span className="text-xs text-gray-500 font-mono ml-4">nexora-dashboard-v1.ts</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-6 w-20 bg-indigo-500/10 border border-indigo-500/30 rounded-full flex items-center justify-center text-[10px] font-semibold text-indigo-400">
                  Active Streak: 🔥 8
                </div>
                <div className="h-6 w-24 bg-cyan-500/10 border border-cyan-500/30 rounded-full flex items-center justify-center text-[10px] font-semibold text-cyan-400">
                  Rank: Master
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Dashboard Left card */}
              <div className="md:col-span-2 space-y-6">
                <div className="glass-card bg-indigo-950/20 p-6 rounded-xl border-l-4 border-indigo-500">
                  <span className="text-[10px] text-indigo-400 font-extrabold uppercase tracking-widest">Continue Learning</span>
                  <h4 className="text-lg font-bold text-white mt-1">Full-Stack AI Application Development</h4>
                  <div className="w-full bg-white/5 rounded-full h-2 mt-4 overflow-hidden">
                    <div className="bg-gradient-to-r from-indigo-500 to-cyan-500 h-full rounded-full" style={{ width: "73%" }} />
                  </div>
                  <div className="flex justify-between items-center mt-3 text-xs text-gray-400">
                    <span>Module 4 of 6: Mongoose Modeling & RAG Architecture</span>
                    <span className="text-white font-bold">73% Complete</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="glass-card p-5 rounded-xl">
                    <span className="text-gray-400 text-xs font-semibold">Problems Solved</span>
                    <h5 className="text-2xl font-bold text-cyan-400 mt-2">124 <span className="text-xs text-gray-500">/ 500</span></h5>
                    <div className="w-full bg-white/5 h-1.5 rounded-full mt-3 overflow-hidden">
                      <div className="bg-cyan-400 h-full" style={{ width: "24.8%" }} />
                    </div>
                  </div>
                  <div className="glass-card p-5 rounded-xl">
                    <span className="text-gray-400 text-xs font-semibold">Certificates Earned</span>
                    <h5 className="text-2xl font-bold text-purple-400 mt-2">3 <span className="text-xs text-gray-500">Creds</span></h5>
                    <div className="w-full bg-white/5 h-1.5 rounded-full mt-3 overflow-hidden">
                      <div className="bg-purple-400 h-full" style={{ width: "60%" }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Dashboard Right Sidebar card */}
              <div className="space-y-4">
                <div className="glass-card p-5 rounded-xl border border-white/5">
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles className="w-4 h-4 text-cyan-400 animate-spin" style={{ animationDuration: "8s" }} />
                    <span className="text-xs font-extrabold uppercase text-cyan-400 tracking-wider">AI Recommends</span>
                  </div>
                  <p className="text-xs text-gray-300 leading-relaxed mb-4">
                    "Based on your weak performance in time-complexity test cases on Two-Sum, let's practice standard array algorithms in the Coding Arena."
                  </p>
                  <button className="w-full btn-primary py-2 rounded-lg text-xs font-bold text-white flex items-center justify-center gap-2">
                    Review Code
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ================= SECTION 2 - TRUSTED STATISTICS ================= */}
      <section className="py-16 bg-brand-sec/40 border-y border-white/5 relative">
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="flex flex-col">
              <RollingStat target={10000} suffix="+" />
              <span className="text-xs sm:text-sm text-gray-400 font-poppins mt-2 uppercase tracking-widest font-semibold">Students Enrolled</span>
            </div>
            <div className="flex flex-col">
              <RollingStat target={500} suffix="+" />
              <span className="text-xs sm:text-sm text-gray-400 font-poppins mt-2 uppercase tracking-widest font-semibold">Online Courses</span>
            </div>
            <div className="flex flex-col">
              <RollingStat target={50000} suffix="+" />
              <span className="text-xs sm:text-sm text-gray-400 font-poppins mt-2 uppercase tracking-widest font-semibold">Problems Solved</span>
            </div>
            <div className="flex flex-col">
              <RollingStat target={98} suffix="%" />
              <span className="text-xs sm:text-sm text-gray-400 font-poppins mt-2 uppercase tracking-widest font-semibold">Completion Rate</span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 3 - LEARNING PATHS ================= */}
      <section className="py-24 w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-xs font-extrabold text-cyan-400 uppercase tracking-widest bg-cyan-400/10 px-3.5 py-1.5 rounded-full">Curated Career Journeys</span>
          <h3 className="text-3xl sm:text-4xl font-sora font-extrabold text-white mt-4">Industry-Leading Learning Paths</h3>
          <p className="text-sm sm:text-base text-gray-400 font-poppins mt-2">Comprehensive pathways engineered to transition students into hireable developers.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {[
            { title: "Frontend Developer", desc: "Master CSS, React, Next.js, and complex design layouts.", icon: Code2, color: "border-cyan-500/40 text-cyan-400 bg-cyan-950/10" },
            { title: "Backend Developer", desc: "Deep dive into SQL/NoSQL, REST, WebSockets, and system architectures.", icon: Terminal, color: "border-purple-500/40 text-purple-400 bg-purple-950/10" },
            { title: "Full Stack Developer", desc: "End-to-end setups, state engines, databases, and deployment.", icon: Cpu, color: "border-indigo-500/40 text-indigo-400 bg-indigo-950/10" },
            { title: "AI Engineer", desc: "Generative AI API architectures, Vector DBs, and LLM tuning.", icon: Sparkles, color: "border-pink-500/40 text-pink-400 bg-pink-950/10" },
            { title: "Data Scientist", desc: "Deep statistics modeling, regression, data visualization charts.", icon: GraduationCap, color: "border-green-500/40 text-green-400 bg-green-950/10" }
          ].map((path, idx) => (
            <div key={idx} className={`glass-card p-6 rounded-2xl border ${path.color} flex flex-col justify-between hover:scale-[1.03] duration-300 cursor-pointer`}>
              <div>
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-4">
                  <path.icon className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-white mb-2">{path.title}</h4>
                <p className="text-xs text-gray-400 font-poppins leading-relaxed">{path.desc}</p>
              </div>
              <div className="flex items-center gap-1 text-xs font-bold mt-6 text-white hover:text-cyan-400 transition-colors">
                Start Path
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= SECTION 4 - FEATURES ================= */}
      <section className="py-20 bg-brand-sec/20 border-t border-white/5">
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-xs font-extrabold text-indigo-400 uppercase tracking-widest bg-indigo-400/10 px-3.5 py-1.5 rounded-full">Engineered For Success</span>
            <h3 className="text-3xl sm:text-4xl font-sora font-extrabold text-white mt-4">Feature Suite</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "AI Tutor", desc: "Get instantly unstuck with personal AI mentors rendering explanations and code suggestions 24/7.", icon: Cpu },
              { title: "Coding Arena", desc: "Practice interview questions inside a fully featured Monaco editor supporting multiple popular languages.", icon: Code2 },
              { title: "Smart Quizzes", desc: "Evaluate your level through dynamically generated AI assessments with timed intervals.", icon: CheckCircle },
              { title: "Study Planner", desc: "Input your goal and available timeline to instantly structure a week-by-week personalized roadmap.", icon: Calendar },
              { title: "Certificates", desc: "Unlock beautiful certificates complete with unique IDs and QR codes to verify your skills to recruiters.", icon: FileCode },
              { title: "Analytics", desc: "Track stats such as time-complexity benchmarks, streak multipliers, and language mastery indicators.", icon: Briefcase }
            ].map((feat, idx) => (
              <div key={idx} className="glass-card glass-card-hover p-6 rounded-2xl border border-white/5 flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 shrink-0">
                  <feat.icon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white mb-2">{feat.title}</h4>
                  <p className="text-xs sm:text-sm text-gray-400 font-poppins leading-relaxed">{feat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SECTION 5 - AI SHOWCASE ================= */}
      <section className="py-24 w-full mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-extrabold text-cyan-400 uppercase tracking-widest bg-cyan-400/10 px-3.5 py-1.5 rounded-full">Core intelligence Engine</span>
            <h3 className="text-3xl sm:text-4xl font-sora font-extrabold text-white leading-tight">
              Dynamic AI Copilot <br />
              At Every Step.
            </h3>
            <p className="text-sm sm:text-base text-gray-400 font-poppins leading-relaxed">
              Experience dynamic tutoring built around you. Leverage state-of-the-art LLM prompts customized to review coding complexities, create test plans, or run interviews.
            </p>

            <div className="space-y-3">
              {[
                { id: "tutor", name: "AI Tutor" },
                { id: "quiz", name: "AI Quiz Generator" },
                { id: "planner", name: "AI Study Planner" },
                { id: "coach", name: "AI Interview Coach" }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`w-full text-left px-5 py-3 rounded-xl transition-all duration-300 font-poppins font-medium flex items-center justify-between ${
                    activeTab === tab.id
                      ? "bg-gradient-to-r from-indigo-500/20 to-cyan-500/20 border border-indigo-500/30 text-white"
                      : "bg-white/5 border border-transparent text-gray-400 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {tab.name}
                  {activeTab === tab.id && <Sparkles className="w-4 h-4 text-cyan-400" />}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="glass-card bg-brand-sec/80 rounded-2xl p-5 border border-white/5 min-h-[380px] flex flex-col justify-between shadow-2xl relative overflow-hidden">
              <AnimatePresence mode="wait">
                {activeTab === "tutor" && (
                  <motion.div
                    key="tutor"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4 flex-1 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-2 border-b border-white/5 pb-3">
                        <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
                        <span className="text-xs text-gray-300 font-mono">Tutor Session #124</span>
                      </div>
                      <div className="space-y-3 mt-4">
                        <div className="bg-white/5 p-3.5 rounded-xl max-w-[85%] text-xs text-gray-300 ml-auto">
                          "Explain recursion with a simple example please."
                        </div>
                        <div className="bg-indigo-600/10 border border-indigo-500/20 p-4 rounded-xl max-w-[90%] text-xs text-gray-200">
                          <p className="font-bold text-cyan-400 mb-1">Nexora AI:</p>
                          Recursion is when a function calls itself to solve a smaller subproblem. 
                          Every recursive function requires a <strong className="text-indigo-300">base case</strong> to prevent infinite loops.
                          Here is a classic factorial function:
                          <pre className="bg-black/40 p-2.5 rounded-lg mt-2 text-[10px] text-gray-400 font-mono">
                            {`function factorial(n) {\n  if (n === 1) return 1; // Base case\n  return n * factorial(n - 1); // Recursive case\n}`}
                          </pre>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <input
                        type="text"
                        readOnly
                        placeholder="Ask follow-up question..."
                        className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-gray-500 outline-none"
                      />
                      <button className="btn-primary px-4 rounded-xl text-xs font-bold text-white flex items-center gap-1.5">
                        Ask AI
                      </button>
                    </div>
                  </motion.div>
                )}

                {activeTab === "quiz" && (
                  <motion.div
                    key="quiz"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4 flex-1 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between border-b border-white/5 pb-3">
                        <span className="text-xs text-gray-300 font-mono">Dynamic Quiz Engine</span>
                        <span className="text-xs text-cyan-400 font-bold">Topic: React Suspense</span>
                      </div>
                      <div className="p-4 bg-white/5 rounded-xl border border-white/5 mt-4">
                        <p className="text-sm font-bold text-white mb-4">What is the primary purpose of React Suspense?</p>
                        <div className="space-y-2">
                          <button className="w-full text-left p-3 rounded-lg border border-white/5 bg-white/5 text-xs text-gray-300 hover:border-indigo-500 transition-colors">
                            A) To intercept all state variables within child elements
                          </button>
                          <button className="w-full text-left p-3 rounded-lg border border-indigo-500/50 bg-indigo-500/10 text-xs text-white flex items-center justify-between">
                            <span>B) To show a loading fallback state while children are loading async data</span>
                            <CheckCircle className="w-4 h-4 text-cyan-400" />
                          </button>
                          <button className="w-full text-left p-3 rounded-lg border border-white/5 bg-white/5 text-xs text-gray-300 hover:border-indigo-500 transition-colors">
                            C) To prevent React components from compiling on Server-Side builds
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-between items-center text-xs text-gray-500">
                      <span>Total Questions: 5</span>
                      <span>Difficulty: Intermediate</span>
                    </div>
                  </motion.div>
                )}

                {activeTab === "planner" && (
                  <motion.div
                    key="planner"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4 flex-1 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between border-b border-white/5 pb-3">
                        <span className="text-xs text-gray-300 font-mono">Custom Study Planner</span>
                        <span className="text-xs text-pink-400 font-bold">Goal: Learn Next.js App Router</span>
                      </div>
                      <div className="space-y-3 mt-4">
                        <div className="flex gap-4 p-3 bg-white/5 rounded-xl border border-white/5">
                          <div className="w-8 h-8 rounded-full bg-pink-500/10 text-pink-400 flex items-center justify-center font-bold text-xs">
                            W1
                          </div>
                          <div>
                            <h5 className="text-xs font-bold text-white">Week 1: Layouts & Static Routing</h5>
                            <p className="text-[10px] text-gray-400 mt-1">Study file-based routing structures, page.tsx layouts, loading structures.</p>
                          </div>
                        </div>
                        <div className="flex gap-4 p-3 bg-white/5 rounded-xl border border-white/5">
                          <div className="w-8 h-8 rounded-full bg-cyan-500/10 text-cyan-400 flex items-center justify-center font-bold text-xs">
                            W2
                          </div>
                          <div>
                            <h5 className="text-xs font-bold text-white">Week 2: Data Fetching & Server Actions</h5>
                            <p className="text-[10px] text-gray-400 mt-1">Implement ISR, SSR dynamic fetch components, protect routes with middleware APIs.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-between items-center text-xs text-gray-500">
                      <span>Target Deadline: 3 Weeks</span>
                      <span>Total hours per week: 10 Hours</span>
                    </div>
                  </motion.div>
                )}

                {activeTab === "coach" && (
                  <motion.div
                    key="coach"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4 flex-1 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between border-b border-white/5 pb-3">
                        <span className="text-xs text-gray-300 font-mono">AI Interview Coach</span>
                        <span className="text-xs text-purple-400 font-bold">Domain: Frontend (DSA)</span>
                      </div>
                      <div className="space-y-3 mt-4">
                        <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                          <span className="text-[10px] text-gray-500">Interviewer Question:</span>
                          <p className="text-xs text-white font-bold mt-1">"What is the difference between debounce and throttle?"</p>
                        </div>
                        <div className="p-3 bg-green-500/5 border border-green-500/20 rounded-xl">
                          <div className="flex justify-between items-center">
                            <span className="text-[10px] text-green-400 font-bold">AI Coach Score: 88/100</span>
                            <span className="text-[9px] text-gray-500">Feedback</span>
                          </div>
                          <p className="text-[10px] text-gray-300 mt-1">
                            "Excellent conceptual clarity. Tip: Add that debouncing delays execution until a timeout expires, whereas throttling guarantees periodic trigger execution."
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="btn-primary w-full py-2 rounded-xl text-xs font-bold text-white flex items-center justify-center gap-1.5">
                        Start Audio Mock Response
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 6 - CODING ARENA PREVIEW ================= */}
      <section className="py-24 bg-brand-sec/10 border-y border-white/5">
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-xs font-extrabold text-indigo-400 uppercase tracking-widest bg-indigo-400/10 px-3.5 py-1.5 rounded-full">Interactive compiler</span>
            <h3 className="text-3xl sm:text-4xl font-sora font-extrabold text-white mt-4">Sleek Coding Arena Preview</h3>
            <p className="text-sm sm:text-base text-gray-400 font-poppins mt-2">Test your algorithms directly on our simulated interactive LeetCode playground.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Problem Panel */}
            <div className="lg:col-span-5 glass-card bg-brand-sec/80 rounded-2xl p-6 border border-white/5 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xs font-bold bg-green-500/10 text-green-400 px-2.5 py-1 rounded-md">Easy</span>
                  <span className="text-xs text-gray-400">Problem 1 of 500</span>
                </div>
                <h4 className="text-xl font-bold text-white mb-4">1. Two Sum</h4>
                <p className="text-xs sm:text-sm text-gray-300 font-poppins leading-relaxed mb-4">
                  Given an array of integers <code className="bg-white/5 px-1.5 py-0.5 rounded text-cyan-400 text-xs">nums</code> and an integer <code className="bg-white/5 px-1.5 py-0.5 rounded text-cyan-400 text-xs">target</code>, return indices of the two numbers such that they add up to <code className="bg-white/5 px-1.5 py-0.5 rounded text-cyan-400 text-xs">target</code>.
                </p>
                <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-3 font-mono text-[10px] sm:text-xs">
                  <div>
                    <span className="text-gray-500 font-bold block mb-1">Example 1:</span>
                    <span className="text-gray-400 block"><strong className="text-white">Input:</strong> nums = [2,7,11,15], target = 9</span>
                    <span className="text-gray-400 block"><strong className="text-white">Output:</strong> [0,1]</span>
                    <span className="text-gray-400 block"><strong className="text-white">Explanation:</strong> Because nums[0] + nums[1] == 9, we return [0, 1].</span>
                  </div>
                </div>
              </div>
              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between">
                <span className="text-xs text-gray-500">Prepared for Judge0 Engine</span>
                <Link href="/coding" className="text-xs font-bold text-cyan-400 flex items-center gap-1 hover:underline">
                  Go to Arena
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Monaco look editor panel */}
            <div className="lg:col-span-7 glass-card rounded-2xl overflow-hidden border border-white/5 flex flex-col justify-between">
              <div>
                {/* Editor Header tabs */}
                <div className="bg-black/30 border-b border-white/5 px-4 py-3 flex items-center justify-between">
                  <div className="flex gap-2">
                    {["javascript", "python", "cpp", "java"].map((lang) => (
                      <button
                        key={lang}
                        onClick={() => setCodeLang(lang as any)}
                        className={`px-3 py-1 rounded text-xs font-mono font-medium transition-colors ${
                          codeLang === lang
                            ? "bg-indigo-600/30 text-indigo-300 border border-indigo-500/50"
                            : "text-gray-400 hover:text-white"
                        }`}
                      >
                        {lang === "cpp" ? "C++" : lang === "java" ? "Java" : lang.charAt(0).toUpperCase() + lang.slice(1)}
                      </button>
                    ))}
                  </div>
                  <span className="text-[10px] text-gray-500 font-mono">editor_workspace.ts</span>
                </div>

                {/* Editor Content Area */}
                <div className="p-4 bg-brand-sec/45 font-mono text-[10px] sm:text-xs overflow-x-auto text-gray-300 leading-relaxed min-h-[220px]">
                  <pre className="whitespace-pre">{codeTemplates[codeLang]}</pre>
                </div>
              </div>

              {/* Editor Buttons */}
              <div className="bg-black/30 border-t border-white/5 px-4 py-3 flex items-center justify-between">
                <span className="text-xs text-gray-500">Status: Idle</span>
                <div className="flex gap-3">
                  <button className="px-4 py-2 rounded-xl bg-white/5 text-xs font-bold text-gray-300 hover:text-white border border-white/5 transition-colors">
                    Run Tests
                  </button>
                  <button className="btn-primary px-5 py-2 rounded-xl text-xs font-bold text-white flex items-center gap-1.5">
                    Submit Solution
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 7 - TESTIMONIALS ================= */}
      <section className="py-24 w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-xs font-extrabold text-purple-400 uppercase tracking-widest bg-purple-400/10 px-3.5 py-1.5 rounded-full">Student Stories</span>
          <h3 className="text-3xl sm:text-4xl font-sora font-extrabold text-white mt-4">Wowed By The Experience</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "Sarah Connor", role: "Software Engineer @ Stripe", quote: "The combination of LeetCode-style coding and personalized AI tutoring is incredible. I got unstuck in minutes instead of waiting hours.", avatar: "SC" },
            { name: "David Chen", role: "AI Student at Stanford", quote: "The AI Study Planner generated a week-by-week curriculum that perfectly lined up with my semester objectives. Highly recommend!", avatar: "DC" },
            { name: "Elena Rostova", role: "Self-taught Developer", quote: "The absolute best platform interface I have ever experienced. Sleek glassmorphism, instant feedback, and certified credentials. Worth every penny.", avatar: "ER" }
          ].map((testi, idx) => (
            <div key={idx} className="glass-card p-6 rounded-2xl border border-white/5 flex flex-col justify-between">
              <p className="text-xs sm:text-sm text-gray-300 font-poppins italic leading-relaxed">
                "{testi.quote}"
              </p>
              <div className="flex items-center gap-3 mt-6">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-400 to-indigo-500 flex items-center justify-center font-bold text-white text-xs">
                  {testi.avatar}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">{testi.name}</h4>
                  <span className="text-[10px] text-gray-500 font-poppins">{testi.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= SECTION 8 - FOOTER ================= */}
      <footer className="bg-brand-sec/80 border-t border-white/5 py-12">
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <span
              className="text-2xl font-black font-sora bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent"
              style={{ fontFamily: "var(--font-sora)" }}
            >
              NEXORA
            </span>
            <p className="text-xs text-gray-500 font-poppins leading-relaxed">
              Premium AI-Powered Learning Management System and compiler execution playground.
            </p>
          </div>
          <div>
            <h5 className="text-xs font-bold text-white uppercase tracking-wider mb-4 font-sora">Modules</h5>
            <ul className="space-y-2 text-xs text-gray-500 font-poppins">
              <li><Link href="/dashboard" className="hover:text-white transition-colors">Learning Dashboard</Link></li>
              <li><Link href="/coding" className="hover:text-white transition-colors">Coding Arena</Link></li>
              <li><Link href="/ai-hub" className="hover:text-white transition-colors">AI Hub Copilot</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="text-xs font-bold text-white uppercase tracking-wider mb-4 font-sora">Instructor</h5>
            <ul className="space-y-2 text-xs text-gray-500 font-poppins">
              <li><Link href="/instructor" className="hover:text-white transition-colors">Analytics Panel</Link></li>
              <li><Link href="/instructor" className="hover:text-white transition-colors">Course Editor</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="text-xs font-bold text-white uppercase tracking-wider mb-4 font-sora">Security</h5>
            <p className="text-xs text-gray-500 font-poppins leading-relaxed">
              Platform architectures and compiler connections configured secure via environment structures.
            </p>
          </div>
        </div>
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/5 mt-12 pt-8 text-center text-xs text-gray-600">
          © 2026 NEXORA AI Inc. All rights reserved. Master Skills. Build Software. Evolve Careers.
        </div>
      </footer>
    </div>
  );
}
