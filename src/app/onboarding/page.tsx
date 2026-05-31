"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { GraduationCap, ArrowRight, Briefcase, Cpu, CheckCircle } from "lucide-react";
import { updateSessionUser } from "@/services/storage";

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [level, setLevel] = useState<"beginner" | "intermediate" | "expert">("intermediate");
  const [domain, setDomain] = useState<"fullstack" | "data-science" | "ai">("fullstack");
  const [goal, setGoal] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      setIsLoading(true);
      
      setTimeout(() => {
        const storedUser = localStorage.getItem("nexora_user");
        if (storedUser) {
          try {
            const userObj = JSON.parse(storedUser);
            userObj.onboarded = true;
            userObj.domain = domain;
            userObj.level = level;
            userObj.goal = goal;

            // Seed dynamic course based on selected domain
            if (domain === "ai") {
              userObj.enrolledCourses = [
                {
                  id: "course-1",
                  title: "Full-Stack AI Application Development",
                  thumbnail: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60",
                  level: "advanced",
                  category: "AI Engineering",
                  progress: 5,
                  completedLessons: 1,
                  totalLessons: 16,
                  xpGained: 100
                }
              ];
            } else {
              userObj.enrolledCourses = [
                {
                  id: "course-2",
                  title: "Data Structures & Algorithms Masterclass",
                  thumbnail: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=60",
                  level: "intermediate",
                  category: "Computer Science",
                  progress: 10,
                  completedLessons: 2,
                  totalLessons: 20,
                  xpGained: 150
                }
              ];
            }

            updateSessionUser(userObj);
          } catch (e) {
            console.error(e);
          }
        }
        setIsLoading(false);
        router.push("/dashboard");
      }, 1500);
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg flex flex-col justify-center items-center relative overflow-hidden px-4 py-12">
      {/* Background Orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] bg-accent/15 rounded-full blur-[130px] animate-pulse-glow" style={{ animationDelay: "2s" }} />
      </div>

      <div className="w-full max-w-xl">
        {/* Onboarding Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-block">
            <BrandLogo size="lg" className="mx-auto drop-shadow-[0_0_20px_rgba(99,102,241,0.3)] mb-4" />
          </Link>
          <h2 className="text-3xl font-sora font-extrabold text-white mt-4">Personalize Your Journey</h2>
          <p className="text-sm text-gray-400 mt-2 font-poppins">We customize your course tracks and AI studies based on your goals.</p>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-white/5 rounded-full h-1.5 mb-8 overflow-hidden">
          <div
            className="bg-gradient-to-r from-indigo-500 to-cyan-500 h-full rounded-full transition-all duration-500"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>

        {/* Form panel */}
        <div className="glass-card p-8 rounded-2xl w-full border border-white/10 shadow-2xl relative">
          
          {/* STEP 1: Experience Level */}
          {step === 1 && (
            <div className="space-y-6">
              <h3 className="text-lg font-sora font-bold text-white mb-4">What is your current programming experience?</h3>
              <div className="space-y-3">
                {[
                  { id: "beginner", title: "Beginner", desc: "Never coded before or know only standard fundamentals." },
                  { id: "intermediate", title: "Intermediate", desc: "Understand loops, objects, arrays, and build simple apps." },
                  { id: "expert", title: "Master / Senior", desc: "Build SaaS, manage complexity, optimize backend routes." }
                ].map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => setLevel(l.id as any)}
                    className={`w-full text-left p-4 rounded-xl transition-all duration-300 font-poppins border ${
                      level === l.id
                        ? "bg-gradient-to-r from-indigo-500/20 to-cyan-500/20 border-indigo-500/50 text-white"
                        : "bg-white/5 border-transparent text-gray-400 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <span className="font-bold block text-sm">{l.title}</span>
                    <span className="text-xs text-gray-400 mt-1 block">{l.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2: Career Domain Focus */}
          {step === 2 && (
            <div className="space-y-6">
              <h3 className="text-lg font-sora font-bold text-white mb-4">What is your target career domain?</h3>
              <div className="grid grid-cols-1 gap-3">
                {[
                  { id: "fullstack", title: "Full Stack Engineer", desc: "React/Next.js frontends and Node.js REST databases.", icon: GraduationCap },
                  { id: "data-science", title: "Data Scientist", desc: "Python statistics, regression models, Recharts visuals.", icon: Briefcase },
                  { id: "ai", title: "AI & ML Engineer", desc: "Generative AI APIs, Vector Embeddings, RAG stores.", icon: Cpu }
                ].map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setDomain(d.id as any)}
                    className={`w-full text-left p-4 rounded-xl transition-all duration-300 font-poppins border flex items-center gap-4 ${
                      domain === d.id
                        ? "bg-gradient-to-r from-indigo-500/20 to-cyan-500/20 border-indigo-500/50 text-white"
                        : "bg-white/5 border-transparent text-gray-400 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                      <d.icon className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div>
                      <span className="font-bold block text-sm">{d.title}</span>
                      <span className="text-xs text-gray-400 mt-1 block">{d.desc}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 3: Goal Input */}
          {step === 3 && (
            <div className="space-y-6">
              <h3 className="text-lg font-sora font-bold text-white mb-4">Tell us your absolute learning goal</h3>
              <p className="text-xs text-gray-400 font-poppins">This initializes your week-by-week Gemini study plan copilot.</p>
              <textarea
                required
                rows={4}
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                placeholder="e.g., Build a complete SaaS with React, MongoDB, and Next.js APIs within 3 months to land a junior job."
                className="block w-full px-4 py-3 border border-white/10 rounded-xl bg-white/5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all sm:text-sm font-poppins"
              />
            </div>
          )}

          <div className="mt-8 flex justify-between items-center">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="text-xs font-semibold font-poppins text-gray-400 hover:text-white transition-colors"
              >
                Back
              </button>
            ) : (
              <div />
            )}

            <button
              onClick={handleNext}
              disabled={isLoading || (step === 3 && !goal)}
              className="btn-primary flex justify-center items-center py-3 px-6 rounded-xl text-xs font-semibold text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-poppins"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  {step === 3 ? "Initialize Platform" : "Next Step"}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
