"use client";

import React, { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { ShieldAlert, Plus, Trash2, ArrowRight, CheckCircle2 } from "lucide-react";

export default function AdminCreateCoursePage() {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [modules, setModules] = useState<Array<{ title: string; lectures: string[] }>>([
    { title: "Module 1: Getting Started", lectures: ["1.1 Introduction Overview"] }
  ]);
  const [isPublishing, setIsPublishing] = useState(false);
  const [published, setPublished] = useState(false);

  const addModule = () => {
    setModules([...modules, { title: `Module ${modules.length + 1}: Title`, lectures: [] }]);
  };

  const removeModule = (idx: number) => {
    setModules(modules.filter((_, i) => i !== idx));
  };

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    setIsPublishing(true);
    setTimeout(() => {
      setIsPublishing(false);
      setPublished(true);
      setTimeout(() => setPublished(false), 2000);
      setTitle("");
      setDesc("");
      setModules([{ title: "Module 1: Getting Started", lectures: ["1.1 Introduction Overview"] }]);
    }, 1500);
  };

  return (
    <DashboardLayout>
      <div className="space-y-8 w-full max-w-full">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-sora font-extrabold text-white">Create New Course</h1>
          <p className="text-sm text-gray-400 font-poppins mt-1">Design syllabus curriculums, lectures lists, and publish to students directories.</p>
        </div>

        <div className="glass-card p-8 rounded-2xl border border-white/5 max-w-2xl mx-auto font-poppins space-y-6">
          <h3 className="text-lg font-sora font-bold text-white mb-4">Syllabus Designer Specifications</h3>
          
          <form onSubmit={handlePublish} className="space-y-6">
            <div className="space-y-4">
              <div>
                <label className="text-[10px] text-gray-400 font-bold block uppercase tracking-wider mb-2">Course Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Deep Learning with TensorFlow"
                  className="block w-full px-4 py-2.5 border border-white/10 rounded-xl bg-white/5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all sm:text-sm"
                />
              </div>

              <div>
                <label className="text-[10px] text-gray-400 font-bold block uppercase tracking-wider mb-2">Course Description</label>
                <textarea
                  required
                  rows={3}
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  placeholder="Provide an overview of the curriculum modules..."
                  className="block w-full px-4 py-2.5 border border-white/10 rounded-xl bg-white/5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all sm:text-sm"
                />
              </div>

              {/* Module lists builder */}
              <div className="space-y-4 pt-2">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] text-gray-400 font-bold block uppercase tracking-wider">Curriculum Modules</label>
                  <button
                    type="button"
                    onClick={addModule}
                    className="flex items-center gap-1 text-[10px] font-bold text-cyan-400 hover:text-cyan-300 transition-colors uppercase tracking-wider"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Module
                  </button>
                </div>

                <div className="space-y-3">
                  {modules.map((mod, idx) => (
                    <div key={idx} className="flex gap-3 items-center p-3 bg-white/5 border border-white/5 rounded-xl">
                      <input
                        type="text"
                        required
                        value={mod.title}
                        onChange={(e) => {
                          const updated = [...modules];
                          updated[idx].title = e.target.value;
                          setModules(updated);
                        }}
                        className="flex-1 bg-transparent border-none text-xs text-white focus:outline-none font-bold"
                      />
                      <button
                        type="button"
                        onClick={() => removeModule(idx)}
                        className="text-gray-500 hover:text-red-400 transition-colors shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center pt-6 border-t border-white/5 font-poppins">
              {published && (
                <span className="flex items-center gap-1.5 text-xs text-green-400 font-semibold animate-pulse">
                  <CheckCircle2 className="w-4 h-4" /> Course published!
                </span>
              )}
              <div className="flex-1" />
              <button
                type="submit"
                disabled={isPublishing || !title.trim()}
                className="btn-primary flex justify-center items-center py-3 px-6 rounded-xl text-xs font-semibold text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-poppins shrink-0"
              >
                {isPublishing ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    Publish Syllabus Track
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
}
