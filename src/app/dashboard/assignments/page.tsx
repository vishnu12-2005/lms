"use client";

import React, { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { FileCode, Upload, CheckCircle2, AlertTriangle, ArrowRight, ShieldAlert } from "lucide-react";

export default function StudentAssignmentsPage() {
  const [isUploading, setIsUploading] = useState(false);
  const [uploaded, setUploaded] = useState(false);

  const assignments = [
    {
      id: "asgn-01",
      title: "RAG Prompt Template Architectures",
      course: "Full-Stack AI Application Development",
      dueDate: "June 5, 2026",
      status: "pending",
      desc: "Implement a clean system prompt template matching conversational parameters in typescript and upload the module script."
    },
    {
      id: "asgn-02",
      title: "Mongoose Streaks schema model hooks",
      course: "Distributed Backend & API Engineering",
      dueDate: "May 25, 2026",
      status: "graded",
      grade: "A (95/100)",
      desc: "Model a secure student database connection equipped with hot-reload triggers and pre-save streak counters."
    }
  ];

  const handleUpload = () => {
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      setUploaded(true);
      setTimeout(() => setUploaded(false), 2000);
    }, 1500);
  };

  return (
    <DashboardLayout>
      <div className="space-y-8 w-full max-w-full">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-sora font-extrabold text-white">Course Assignments</h1>
          <p className="text-sm text-gray-400 font-poppins mt-1">Review active coding challenges, grades, and upload submission scripts.</p>
        </div>

        {/* List Grid */}
        <div className="grid grid-cols-1 gap-8 w-full max-w-full">
          {assignments.map((asgn) => (
            <div key={asgn.id} className="glass-card p-6 sm:p-8 rounded-2xl border border-white/5 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              
              {/* Info Column */}
              <div className="md:col-span-2 space-y-4">
                <div className="flex items-center gap-3">
                  <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold font-poppins uppercase tracking-wider ${
                    asgn.status === "graded" ? "bg-green-500/10 text-green-400" : "bg-yellow-500/10 text-yellow-400"
                  }`}>
                    {asgn.status}
                  </span>
                  <span className="text-[10px] text-gray-500 font-bold font-poppins truncate max-w-[200px]">{asgn.course}</span>
                </div>
                <h3 className="text-xl font-sora font-bold text-white">{asgn.title}</h3>
                <p className="text-xs sm:text-sm text-gray-400 font-poppins leading-relaxed">{asgn.desc}</p>
                <div className="text-xs text-gray-500 font-poppins">
                  Due Date: <span className="text-white font-bold">{asgn.dueDate}</span>
                </div>
              </div>

              {/* Upload Action Column */}
              <div className="glass-card bg-black/20 p-6 rounded-xl border border-white/5 flex flex-col justify-center items-center text-center space-y-4 shrink-0 font-poppins md:col-span-1">
                {asgn.status === "graded" ? (
                  <div className="space-y-2">
                    <CheckCircle2 className="w-10 h-10 text-green-400 mx-auto" />
                    <span className="text-xs text-gray-400 block">Graded Result</span>
                    <span className="text-lg font-bold text-white block">{asgn.grade}</span>
                  </div>
                ) : (
                  <div className="space-y-4 w-full">
                    <div className="flex flex-col items-center">
                      <Upload className="w-8 h-8 text-indigo-400 mb-2" />
                      <span className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider">Drag file or click</span>
                    </div>
                    
                    <button
                      onClick={handleUpload}
                      disabled={isUploading}
                      className="w-full btn-primary py-2 rounded-xl text-xs font-semibold text-white flex justify-center items-center gap-2"
                    >
                      {isUploading ? (
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : uploaded ? (
                        <>Submitted!</>
                      ) : (
                        <>Upload File</>
                      )}
                    </button>
                  </div>
                )}
              </div>

            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
