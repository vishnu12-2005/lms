"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Search, Sparkles, BookOpen, Clock, Award, ArrowRight } from "lucide-react";

export default function CoursesCatalogPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", name: "All Engineering" },
    { id: "frontend", name: "Frontend Masters" },
    { id: "backend", name: "Backend Architecture" },
    { id: "ai", name: "AI & Data Science" }
  ];

  const courses = [
    {
      id: "fullstack-ai",
      title: "Full-Stack AI Application Development",
      category: "ai",
      desc: "Learn to build modern SaaS powered by RAG models, Vector databases, and Next.js server actions.",
      lessons: 24,
      hours: 12,
      difficulty: "Advanced",
      rating: "4.9"
    },
    {
      id: "nextjs-masters",
      title: "Next.js 16 Production Architectures",
      category: "frontend",
      desc: "Master Server-Side Rendering, Static Site Generation, ISR layouts, middleware routing, and caching structures.",
      lessons: 18,
      hours: 9,
      difficulty: "Intermediate",
      rating: "4.8"
    },
    {
      id: "backend-distributed",
      title: "Distributed Backend & API Engineering",
      category: "backend",
      desc: "Design scalable REST & WebSocket channels, manage complex schema modeling, and orchestrate Docker environments.",
      lessons: 30,
      hours: 15,
      difficulty: "Advanced",
      rating: "4.9"
    },
    {
      id: "react-design-system",
      title: "Sleek UI Systems & Animation Engineering",
      category: "frontend",
      desc: "Craft interactive CSS ecosystems, Framer Motion transitions, responsive grids, and micro-interactions.",
      lessons: 15,
      hours: 8,
      difficulty: "Beginner",
      rating: "4.7"
    }
  ];

  const filteredCourses = courses.filter((c) => {
    const matchesSearch = c.title.toLowerCase().includes(search.toLowerCase()) || c.desc.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === "all" || c.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="relative min-h-screen bg-brand-bg text-white overflow-x-hidden flex flex-col">
      <Navbar />

      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <main className="flex-1 w-full max-w-full px-4 sm:px-6 lg:px-8 py-32 flex flex-col items-center">
        {/* Header */}
        <div className="text-center max-w-3xl mb-16">
          <span className="text-xs font-extrabold text-cyan-400 uppercase tracking-widest bg-cyan-400/10 px-4 py-2 rounded-full font-poppins">
            Nexora Catalog
          </span>
          <h1 className="text-4xl sm:text-5xl font-sora font-extrabold text-white mt-6 leading-tight">
            Explore Career Tracks
          </h1>
          <p className="text-sm text-gray-400 font-poppins mt-2">
            Engineered curriculums loaded with compiler playgrounds and AI review mentors.
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="w-full max-w-5xl flex flex-col md:flex-row items-center justify-between gap-4 mb-12">
          {/* Search bar */}
          <div className="relative w-full md:max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-500" />
            </div>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search courses..."
              className="block w-full pl-10 pr-3 py-2.5 border border-white/10 rounded-xl bg-white/5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all sm:text-sm font-poppins"
            />
          </div>

          {/* Category tabs */}
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold font-poppins transition-all duration-300 border ${
                  activeCategory === cat.id
                    ? "bg-gradient-to-r from-indigo-500 to-cyan-500 border-indigo-500/50 text-white shadow-md"
                    : "bg-white/5 border-transparent text-gray-400 hover:text-white"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Courses Catalog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl px-4">
          {filteredCourses.length > 0 ? (
            filteredCourses.map((c) => (
              <div key={c.id} className="glass-card glass-card-hover p-6 rounded-2xl border border-white/5 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 font-poppins">
                      {c.difficulty}
                    </span>
                    <span className="text-xs text-yellow-400 font-bold font-poppins">⭐ {c.rating}</span>
                  </div>
                  <h3 className="text-lg font-sora font-bold text-white mb-2">{c.title}</h3>
                  <p className="text-xs sm:text-sm text-gray-400 font-poppins leading-relaxed mb-6">{c.desc}</p>
                </div>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5 text-xs text-gray-500">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" /> {c.lessons} Lessons</span>
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {c.hours} Hours</span>
                  </div>
                  <Link href={`/course/${c.id}`} className="text-xs font-bold text-cyan-400 flex items-center gap-1 hover:text-cyan-300 font-poppins">
                    Syllabus
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-2 text-center py-20 text-gray-500">
              No courses matching your criteria were found.
            </div>
          )}
        </div>
      </main>

      <footer className="bg-brand-sec/80 border-t border-white/5 py-12 text-center text-xs text-gray-600">
        © 2026 NEXORA AI Inc. Master Skills. Build Software. Evolve Careers.
      </footer>
    </div>
  );
}
