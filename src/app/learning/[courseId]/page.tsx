"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import {
  List,
  PlayCircle,
  CheckCircle2,
  FileText,
  Bookmark,
  ChevronRight,
  Sparkles,
  Award,
  BookOpen,
  Settings,
  Edit3
} from "lucide-react";

// Mock Syllabus Data
const MOCK_COURSE = {
  id: "course-1",
  title: "Full-Stack AI Application Development",
  modules: [
    {
      id: "mod-1",
      title: "Module 1: Large Language Model Foundations",
      lessons: [
        { id: "les-1", title: "1.1 Introduction to Generative AI Systems", duration: "12m", video: "https://www.w3schools.com/html/mov_bbb.mp4", description: "Learn the core history, transformers base models, and token architectures." },
        { id: "les-2", title: "1.2 Vector Embeddings and Cosine Distance", duration: "18m", video: "https://www.w3schools.com/html/movie.mp4", description: "Understand how textual tokens map into numerical high-dimensional vector spaces." }
      ]
    },
    {
      id: "mod-2",
      title: "Module 2: App router Architectures & AI",
      lessons: [
        { id: "les-3", title: "2.1 Next.js 15 Server Components & Actions", duration: "15m", video: "https://www.w3schools.com/html/mov_bbb.mp4", description: "Connect frontend client interfaces directly to database methods with Server Actions." },
        { id: "les-4", title: "2.2 Integrating the Gemini API and Prompts", duration: "22m", video: "https://www.w3schools.com/html/movie.mp4", description: "Write optimal systems, parameters, and histories using Google Gen AI SDK." }
      ]
    }
  ]
};

export default function CoursePlayer() {
  const [selectedLesson, setSelectedLesson] = useState(MOCK_COURSE.modules[0].lessons[0]);
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  const [personalNotes, setPersonalNotes] = useState("");
  const [rightTab, setRightTab] = useState<"resources" | "notes">("resources");

  const handleLessonSelect = (lesson: any) => {
    setSelectedLesson(lesson);
  };

  const handleToggleComplete = (lessonId: string) => {
    if (completedLessons.includes(lessonId)) {
      setCompletedLessons(completedLessons.filter((id) => id !== lessonId));
    } else {
      setCompletedLessons([...completedLessons, lessonId]);
    }
  };

  const totalLessonsCount = MOCK_COURSE.modules.reduce((sum, mod) => sum + mod.lessons.length, 0);
  const progressPercentage = Math.round((completedLessons.length / totalLessonsCount) * 100);

  return (
    <div className="min-h-screen bg-brand-bg relative pt-20 flex flex-col h-screen overflow-hidden">
      <Navbar />

      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        
        {/* COLUMN 1: LEFT SIDEBAR - MODULE INDEX */}
        <aside className="w-full lg:w-80 bg-brand-sec/80 border-r border-white/5 flex flex-col overflow-hidden shrink-0">
          <div className="p-4 border-b border-white/5 bg-black/10">
            <h2 className="text-sm font-bold text-white font-sora truncate">{MOCK_COURSE.title}</h2>
            <div className="flex justify-between items-center mt-2.5">
              <span className="text-[10px] text-gray-500 font-mono">Progress: {progressPercentage}%</span>
              <span className="text-[10px] text-cyan-400 font-bold">{completedLessons.length} / {totalLessonsCount} Completed</span>
            </div>
            <div className="w-full bg-white/5 h-1.5 rounded-full mt-2 overflow-hidden">
              <div className="bg-cyan-400 h-full transition-all duration-300" style={{ width: `${progressPercentage}%` }} />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {MOCK_COURSE.modules.map((mod) => (
              <div key={mod.id} className="space-y-1.5">
                <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-relaxed">
                  {mod.title}
                </h3>
                <div className="space-y-1">
                  {mod.lessons.map((les) => {
                    const isSelected = selectedLesson.id === les.id;
                    const isCompleted = completedLessons.includes(les.id);
                    
                    return (
                      <div
                        key={les.id}
                        onClick={() => handleLessonSelect(les)}
                        className={`w-full text-left px-3 py-2.5 rounded-xl border transition-all duration-300 flex items-center justify-between cursor-pointer ${
                          isSelected
                            ? "bg-indigo-600/10 border-indigo-500/50"
                            : "bg-white/5 border-transparent hover:bg-white/10"
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <PlayCircle className={`w-4 h-4 shrink-0 ${isSelected ? "text-cyan-400" : "text-gray-500"}`} />
                          <span className={`text-xs font-medium truncate ${isSelected ? "text-white" : "text-gray-400"}`}>
                            {les.title}
                          </span>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleToggleComplete(les.id);
                          }}
                          className="shrink-0 p-1 text-gray-500 hover:text-white"
                        >
                          <CheckCircle2 className={`w-4 h-4 ${isCompleted ? "text-green-500" : "text-gray-500"}`} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* COLUMN 2: CENTER WORKSPACE - VIDEO PLAYER & LECTURE NOTES */}
        <main className="flex-1 overflow-y-auto p-6 bg-brand-bg flex flex-col gap-6">
          {/* Simulated HTML5 Video Container */}
          <div className="w-full aspect-video rounded-2xl overflow-hidden glass-card p-1 border border-white/5 relative group bg-black shadow-2xl">
            <video
              key={selectedLesson.id}
              controls
              className="w-full h-full object-cover rounded-xl"
              src={selectedLesson.video}
            />
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h1 className="text-xl sm:text-2xl font-bold text-white font-sora">{selectedLesson.title}</h1>
              <span className="text-xs text-gray-500 font-mono">Duration: {selectedLesson.duration}</span>
            </div>

            <div className="glass-card p-5 rounded-2xl border border-white/5 space-y-3">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                Lecture Summary & Notes
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-poppins">
                {selectedLesson.description}
              </p>
            </div>
          </div>
        </main>

        {/* COLUMN 3: RIGHT PANEL - RESOURCES & STUDY NOTES */}
        <aside className="w-full lg:w-80 bg-brand-sec/80 border-l border-white/5 flex flex-col overflow-hidden shrink-0">
          <div className="bg-black/40 border-b border-white/5 px-4 py-2 flex gap-4 shrink-0">
            <button
              onClick={() => setRightTab("resources")}
              className={`text-xs font-semibold py-2.5 transition-colors ${
                rightTab === "resources" ? "text-cyan-400 border-b-2 border-cyan-400" : "text-gray-400 hover:text-white"
              }`}
            >
              Resources
            </button>
            <button
              onClick={() => setRightTab("notes")}
              className={`text-xs font-semibold py-2.5 transition-colors ${
                rightTab === "notes" ? "text-cyan-400 border-b-2 border-cyan-400" : "text-gray-400 hover:text-white"
              }`}
            >
              Study Notes
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 leading-relaxed">
            {rightTab === "resources" && (
              <div className="space-y-3">
                <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest font-sora block mb-2">Attached Material</span>
                <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5 hover:border-cyan-500/30 transition-colors cursor-pointer">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-indigo-400" />
                    <span className="text-xs text-gray-300">architectural_diagram.pdf</span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5 hover:border-cyan-500/30 transition-colors cursor-pointer">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-cyan-400" />
                    <span className="text-xs text-gray-300">vector_db_cheatsheet.md</span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
                </div>
              </div>
            )}

            {rightTab === "notes" && (
              <div className="space-y-4 flex flex-col h-full justify-between">
                <div className="flex-1">
                  <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest font-sora block mb-2">Personal Notebook</span>
                  <textarea
                    value={personalNotes}
                    onChange={(e) => setPersonalNotes(e.target.value)}
                    placeholder="Jot down notes while watching video..."
                    className="w-full h-72 bg-brand-sec border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none resize-none font-poppins leading-relaxed"
                  />
                </div>
                <button className="w-full btn-primary py-2.5 rounded-xl text-xs font-bold text-white flex items-center justify-center gap-1.5">
                  <Edit3 className="w-3.5 h-3.5" />
                  Save Notes
                </button>
              </div>
            )}
          </div>
        </aside>

      </div>
    </div>
  );
}
