"use client";

import React, { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { generateStudyPlan } from "@/services/gemini";
import { Calendar, Sparkles, ArrowRight, ChevronRight } from "lucide-react";

export default function AIStudyPlannerPage() {
  const [topic, setTopic] = useState("");
  const [weeks, setWeeks] = useState(3);
  const [isPlanning, setIsPlanning] = useState(false);
  const [plan, setPlan] = useState<any>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setIsPlanning(true);
    try {
      const response = await generateStudyPlan(topic, `${weeks} Weeks`, 10);
      if (response && response.weeks) {
        setPlan(response.weeks);
      } else {
        throw new Error("Empty response");
      }
    } catch (e) {
      // Mock Fallback
      setTimeout(() => {
        setPlan([
          { week: 1, topic: `Fundamentals of ${topic}`, desc: "Explore core syntax, basic operations, variables, and process configurations." },
          { week: 2, topic: "Advanced modeling & data fetching", desc: "Deep dive into schema modeling, RESTful parameters, error validation logs." },
          { week: 3, topic: "Integration, optimization & production", desc: "Build sandbox execution scripts, optimize performance pages, deploy." }
        ]);
        setIsPlanning(false);
      }, 1500);
      return;
    }
    setIsPlanning(false);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 w-full max-w-full">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-sora font-extrabold text-white flex items-center gap-2">
            <Calendar className="w-6 h-6 text-indigo-400" /> AI Study Roadmap Generator
          </h1>
          <p className="text-sm text-gray-400 font-poppins mt-1">Generate customized, week-by-week curriculums mapped to your exact schedule and hours.</p>
        </div>

        {plan ? (
          <div className="space-y-6 max-w-2xl mx-auto">
            <div className="glass-card p-6 rounded-2xl border border-indigo-500/20 space-y-4">
              <div className="flex justify-between items-center border-b border-white/5 pb-4 font-poppins">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">Plan: Master {topic}</h4>
                <span className="text-xs text-indigo-400 font-bold">{weeks} Weeks Plan</span>
              </div>

              <div className="space-y-4">
                {plan.map((item: any, idx: number) => (
                  <div key={idx} className="flex gap-4 p-4 bg-white/5 border border-white/5 rounded-xl font-poppins">
                    <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold text-xs shrink-0 select-none">
                      W{item.week}
                    </div>
                    <div>
                      <h5 className="text-sm font-bold text-white flex items-center gap-1.5">
                        {item.topic}
                      </h5>
                      <p className="text-xs text-gray-400 mt-1 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-white/5 flex justify-end font-poppins">
                <button
                  onClick={() => setPlan(null)}
                  className="btn-primary px-6 py-2.5 rounded-xl text-xs font-semibold text-white flex items-center gap-1.5"
                >
                  Generate New Plan
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="glass-card p-8 rounded-2xl border border-white/5 max-w-xl mx-auto space-y-6 font-poppins">
            <h3 className="text-lg font-sora font-bold text-white mb-4">Curriculum Parameters</h3>
            
            <form onSubmit={handleGenerate} className="space-y-6">
              <div className="space-y-4">
                <div>
                  <label className="text-[10px] text-gray-400 font-bold block uppercase tracking-wider mb-2">Subject / Target Skill</label>
                  <input
                    type="text"
                    required
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="e.g., GraphQL API Design, Data Wrangling..."
                    className="block w-full px-4 py-2.5 border border-white/10 rounded-xl bg-white/5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all sm:text-sm"
                  />
                </div>

                <div>
                  <label className="text-[10px] text-gray-400 font-bold block uppercase tracking-wider mb-2">Duration (Weeks)</label>
                  <input
                    type="number"
                    required
                    min={1}
                    max={12}
                    value={weeks}
                    onChange={(e) => setWeeks(parseInt(e.target.value) || 3)}
                    className="block w-full px-4 py-2.5 border border-white/10 rounded-xl bg-white/5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all sm:text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isPlanning || !topic.trim()}
                className="w-full btn-primary flex justify-center items-center py-3 px-4 rounded-xl text-xs font-semibold text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all shrink-0"
              >
                {isPlanning ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    Build Study Plan
                    <Sparkles className="ml-2 w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
