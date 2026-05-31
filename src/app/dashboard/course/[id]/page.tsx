"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { List, PlayCircle, CheckCircle2, FileText, Bookmark, ChevronRight, Sparkles, Award, BookOpen, Settings } from "lucide-react";

export default function CourseLearningPlayerPanel() {
  const params = useParams();
  const router = useRouter();
  const courseId = params?.id as string || "fullstack-ai";

  const [activeModule, setActiveModule] = useState(0);
  const [activeLecture, setActiveLecture] = useState(0);
  const [notes, setNotes] = useState("");
  const [savedNotes, setSavedNotes] = useState("");

  const modules = [
    {
      title: "Module 1: Introduction to Generative AI & SaaS Models",
      lectures: [
        { name: "1.1 Welcome to Nexora", duration: "4:20", completed: true, content: "# Welcome to Nexora!\nIn this syllabus session, we will configure process variables and outline SaaS architectures." },
        { name: "1.2 SaaS RAG Architecture vs Fine-tuning", duration: "12:15", completed: true, content: "# RAG vs Fine-tuning\nRetrieval-Augmented Generation processes dynamic vector collections to supply real-time context to LLMs without expensive weights tuning." }
      ]
    },
    {
      title: "Module 2: Mongoose Schemas & Vector Embeddings",
      lectures: [
        { name: "2.1 Configuring Database Models", duration: "15:40", completed: true, content: "# MongoDB Atlas Modeling\nLearn to build secure mongoose schemas that integrate search indexes and active streak structures." },
        { name: "2.2 Generating Embeddings via Gemini API", duration: "18:22", completed: false, content: "# Gemini Embeddings API\nOrchestrate generative wrappers to encrypt code queries into multi-dimensional float vectors." }
      ]
    }
  ];

  const handleSaveNotes = () => {
    setSavedNotes(notes);
    setTimeout(() => alert("Notes saved successfully!"), 500);
  };

  const currentLecture = modules[activeModule]?.lectures[activeLecture] || modules[0].lectures[0];

  return (
    <DashboardLayout>
      <div className="space-y-6 w-full max-w-full">
        {/* Back and title */}
        <div className="flex justify-between items-center">
          <Link href="/dashboard/courses" className="text-xs text-cyan-400 font-bold hover:text-cyan-300 inline-flex items-center gap-1.5 font-poppins">
            ← Back to Courses
          </Link>
          <button
            onClick={() => router.push("/ai")}
            className="flex items-center gap-2 px-3 py-1.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-xl text-xs font-poppins font-semibold"
          >
            <Sparkles className="w-3.5 h-3.5" /> AI Study Assistant
          </button>
        </div>

        {/* 3-Column Learning Player Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Column 1: Navigation Sidebar (Module List) */}
          <div className="lg:col-span-3 glass-card p-4 rounded-2xl border border-white/5 space-y-6 max-h-[600px] overflow-y-auto shrink-0 select-none">
            <h3 className="text-sm font-sora font-bold text-white uppercase tracking-wider flex items-center gap-2 px-2">
              <List className="w-4 h-4 text-cyan-400" /> Modules
            </h3>
            <div className="space-y-4 pt-2">
              {modules.map((mod, modIdx) => (
                <div key={modIdx} className="space-y-2">
                  <span className="text-[10px] text-gray-500 font-extrabold uppercase font-poppins px-2 block">{mod.title}</span>
                  <div className="space-y-1">
                    {mod.lectures.map((lec, lecIdx) => {
                      const isSelected = activeModule === modIdx && activeLecture === lecIdx;
                      return (
                        <button
                          key={lecIdx}
                          onClick={() => {
                            setActiveModule(modIdx);
                            setActiveLecture(lecIdx);
                          }}
                          className={`w-full text-left px-3 py-2 rounded-xl transition-all duration-300 font-poppins flex items-center justify-between ${
                            isSelected
                              ? "bg-white/5 border border-indigo-500/30 text-white"
                              : "border border-transparent text-gray-400 hover:text-white"
                          }`}
                        >
                          <div className="flex items-center gap-2 text-xs">
                            {lec.completed ? (
                              <CheckCircle2 className="w-3.5 h-3.5 text-green-400 shrink-0" />
                            ) : (
                              <PlayCircle className="w-3.5 h-3.5 text-gray-600 shrink-0" />
                            )}
                            <span className="truncate max-w-[140px]">{lec.name}</span>
                          </div>
                          <span className="text-[10px] text-gray-600">{lec.duration}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Core Lecture Media Viewer panel */}
          <div className="lg:col-span-6 glass-card bg-brand-sec/80 p-6 rounded-2xl border border-white/5 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-[10px] text-gray-500 font-extrabold uppercase tracking-wider font-poppins">
                <BookOpen className="w-4 h-4 text-cyan-400" /> Module {activeModule + 1} • Lecture {activeModule + 1}.{activeLecture + 1}
              </div>
              <h2 className="text-xl sm:text-2xl font-sora font-extrabold text-white">{currentLecture.name}</h2>
              
              {/* simulated video slot */}
              <div className="w-full aspect-video bg-black/60 rounded-xl border border-white/5 flex items-center justify-center relative overflow-hidden shadow-2xl group cursor-pointer">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-between p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-[10px] font-mono text-gray-400">nexora-player-v1.mp4</span>
                  <div className="flex justify-between items-center text-xs text-white">
                    <span>{currentLecture.duration}</span>
                    <span>HD 1080p</span>
                  </div>
                </div>
                <div className="w-16 h-16 rounded-full bg-indigo-500/20 group-hover:bg-indigo-500/40 border border-indigo-500/30 text-white flex items-center justify-center transition-all duration-300 shadow-xl shadow-indigo-500/20">
                  <PlayCircle className="w-8 h-8 fill-current" />
                </div>
              </div>

              {/* Lecture context text */}
              <div className="p-4 bg-white/5 border border-white/5 rounded-xl font-poppins text-xs sm:text-sm text-gray-300 leading-relaxed whitespace-pre-line">
                {currentLecture.content}
              </div>
            </div>

            <div className="flex justify-between items-center border-t border-white/5 pt-4">
              <span className="text-[10px] text-gray-500 font-poppins">Completed module: {activeModule > 0 ? "50%" : "25%"}</span>
              <button className="btn-primary px-6 py-2 rounded-xl text-xs font-semibold text-white font-poppins shrink-0">
                Mark as Completed
              </button>
            </div>
          </div>

          {/* Column 3: Personal Notes Workbench */}
          <div className="lg:col-span-3 glass-card p-4 rounded-2xl border border-white/5 flex flex-col justify-between space-y-4 max-h-[600px] overflow-y-auto">
            <div className="space-y-4">
              <h3 className="text-sm font-sora font-bold text-white uppercase tracking-wider flex items-center gap-2 px-2">
                <FileText className="w-4 h-4 text-cyan-400" /> Notepad
              </h3>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Take personal notes on this lecture..."
                className="w-full h-[220px] px-3 py-2 text-xs text-gray-300 placeholder-gray-500 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all font-poppins"
              />
            </div>

            <div className="space-y-3 pt-4 border-t border-white/5">
              <button
                onClick={handleSaveNotes}
                className="w-full btn-secondary py-2.5 rounded-xl text-xs font-semibold text-gray-300 hover:text-white font-poppins"
              >
                Save Notes
              </button>
              {savedNotes && (
                <div className="p-3 bg-indigo-500/5 border border-indigo-500/10 rounded-lg">
                  <span className="text-[9px] text-indigo-400 font-bold font-poppins block uppercase mb-1">Last Saved Notes</span>
                  <p className="text-[10px] text-gray-400 font-poppins leading-relaxed line-clamp-3">{savedNotes}</p>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </DashboardLayout>
  );
}
