"use client";

import React from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { ArrowRight, BookOpen, Clock, Award, CheckCircle, ChevronRight, Star } from "lucide-react";

export default function CourseDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const courseId = params?.id as string || "fullstack-ai";

  const courseData: Record<string, any> = {
    "fullstack-ai": {
      title: "Full-Stack AI Application Development",
      desc: "Learn to build modern SaaS platforms powered by Retrieval-Augmented Generation (RAG) models, Vector databases, and Next.js server actions.",
      lessons: 24,
      hours: 12,
      difficulty: "Advanced",
      rating: "4.9",
      instructor: "Dr. Adrian Thorne",
      syllabus: [
        { title: "Introduction to Generative AI & SaaS Models", items: ["Generative AI architectures overview", "RAG vs fine-tuning", "Setting up process variables"] },
        { title: "Mongoose schemas & Vector Embeddings", items: ["Database connection modeling", "Generating embeddings via Gemini API", "Vector index configuration in Atlas"] },
        { title: "Next.js API & Server Action Pipelines", items: ["Client component wrappers", "Executing server actions secure", "Building response telemetry states"] },
        { title: "Judge0 Sandbox Integration & Production Build", items: ["Sandbox container architecture", "Code execution runtime feedback", "Optimizing build pages output"] }
      ],
      objectives: [
        "Architect end-to-end full stack web platforms equipped with AI agents.",
        "Securely integrate Large Language Models (LLMs) via server actions.",
        "Model Atlas databases complete with search indices and secure session states."
      ]
    },
    "nextjs-masters": {
      title: "Next.js 16 Production Architectures",
      desc: "Master Server-Side Rendering, Static Site Generation, ISR layouts, middleware routing, and caching structures.",
      lessons: 18,
      hours: 9,
      difficulty: "Intermediate",
      rating: "4.8",
      instructor: "Sarah Jenkins (Principal Eng)",
      syllabus: [
        { title: "Dynamic vs Static App Router Modules", items: ["Understanding layouts, templates, and segment configs", "Server side fetch and cache hooks"] },
        { title: "Middleware and Protected Route Hierarchies", items: ["JWT decryption states in edge locations", "Role redirections configurations"] }
      ],
      objectives: [
        "Deploy massive dynamic portals running under Next.js server segments.",
        "Integrate robust cookie-based sessions across API endpoints."
      ]
    }
  };

  const course = courseData[courseId] || courseData["fullstack-ai"];

  const handleEnroll = () => {
    router.push("/onboarding");
  };

  return (
    <div className="relative min-h-screen bg-brand-bg text-white overflow-x-hidden flex flex-col">
      <Navbar />

      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <main className="flex-1 w-full max-w-full px-4 sm:px-6 lg:px-8 py-32 flex justify-center">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-3 gap-12 items-start px-4">
          
          {/* Left Columns - Syllabus Details */}
          <div className="lg:col-span-2 space-y-12">
            <div>
              <span className="text-[10px] font-extrabold uppercase px-3 py-1.5 rounded-full bg-cyan-500/10 text-cyan-400 font-poppins">
                {course.difficulty} Career Track
              </span>
              <h1 className="text-3xl sm:text-5xl font-sora font-extrabold text-white mt-6 leading-tight">
                {course.title}
              </h1>
              <p className="text-sm sm:text-base text-gray-400 font-poppins mt-4 leading-relaxed">
                {course.desc}
              </p>
            </div>

            {/* What you will learn */}
            <div className="glass-card p-6 sm:p-8 rounded-2xl border border-white/5 space-y-6">
              <h3 className="text-xl font-sora font-bold text-white">What You Will Master</h3>
              <ul className="space-y-3">
                {course.objectives.map((obj: string, i: number) => (
                  <li key={i} className="flex gap-3 text-xs sm:text-sm text-gray-300 font-poppins">
                    <CheckCircle className="w-5 h-5 text-cyan-400 shrink-0" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Syllabus */}
            <div className="space-y-6">
              <h3 className="text-xl font-sora font-bold text-white">Syllabus Breakdown</h3>
              <div className="space-y-4">
                {course.syllabus.map((section: any, idx: number) => (
                  <div key={idx} className="glass-card p-6 rounded-xl border border-white/5 space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold text-xs">
                        M{idx + 1}
                      </span>
                      <h4 className="text-sm sm:text-base font-sora font-bold text-white">{section.title}</h4>
                    </div>
                    <ul className="space-y-2 pl-11">
                      {section.items.map((item: string, j: number) => (
                        <li key={j} className="flex items-center gap-2 text-xs text-gray-400 font-poppins">
                          <ChevronRight className="w-3.5 h-3.5 text-cyan-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Enrollment Drawer card */}
          <div className="glass-card p-8 rounded-2xl border border-white/10 shadow-2xl space-y-6 sticky top-28">
            <div className="space-y-2">
              <span className="text-xs text-gray-500 font-poppins">Full Career Access</span>
              <div className="text-3xl font-sora font-extrabold text-white">Free Open-Access</div>
              <div className="flex items-center gap-2 text-xs text-yellow-400 font-bold font-poppins">
                <div className="flex text-yellow-400"><Star className="w-4 h-4 fill-yellow-400" /></div>
                <span>{course.rating} / 5.0 Rating</span>
              </div>
            </div>

            <div className="border-t border-white/5 pt-6 space-y-4 text-xs text-gray-400 font-poppins">
              <div className="flex items-center justify-between">
                <span>Duration:</span>
                <span className="text-white font-bold">{course.hours} Hours Content</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Lectures:</span>
                <span className="text-white font-bold">{course.lessons} Modules</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Author:</span>
                <span className="text-white font-bold">{course.instructor}</span>
              </div>
            </div>

            <button
              onClick={handleEnroll}
              className="w-full btn-primary py-3.5 px-6 rounded-xl text-xs font-semibold text-white flex justify-center items-center gap-2 font-poppins"
            >
              Enroll In Path
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </main>

      <footer className="bg-brand-sec/80 border-t border-white/5 py-12 text-center text-xs text-gray-600">
        © 2026 NEXORA AI Inc. Master Skills. Build Software. Evolve Careers.
      </footer>
    </div>
  );
}
