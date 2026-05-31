"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import {
  getAITutorResponse,
  generateQuiz,
  generateStudyPlan,
  reviewCode,
  getInterviewFeedback
} from "@/services/gemini";
import {
  Sparkles,
  MessageSquare,
  CheckCircle,
  Clock,
  Send,
  Calendar,
  Briefcase,
  Terminal,
  UserCheck,
  FileCode,
  Flame,
  AlertCircle
} from "lucide-react";

export default function AIHub() {
  const [activeTab, setActiveTab] = useState<"tutor" | "quiz" | "planner" | "interview" | "review">("tutor");

  // --- MODEL 1: TUTOR STATE ---
  const [messages, setMessages] = useState<Array<{ role: "user" | "model"; content: string }>>([
    { role: "model", content: "Hello! I am your NEXORA AI Tutor. Ask me any conceptual question or paste code you want explained." }
  ]);
  const [inputVal, setInputVal] = useState("");
  const [isTutorLoading, setIsTutorLoading] = useState(false);

  // --- MODEL 2: QUIZ GENERATOR STATE ---
  const [quizTopic, setQuizTopic] = useState("React Server Components");
  const [quizDiff, setQuizDiff] = useState("intermediate");
  const [quizCount, setQuizCount] = useState(3);
  const [quizQuestions, setQuizQuestions] = useState<any[]>([]);
  const [isQuizLoading, setIsQuizLoading] = useState(false);
  const [quizScores, setQuizScores] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // --- MODEL 3: STUDY PLANNER STATE ---
  const [studyGoal, setStudyGoal] = useState("Master Docker and Kubernetes");
  const [studyDeadline, setStudyDeadline] = useState("2026-07-30");
  const [studyHours, setStudyHours] = useState(8);
  const [studyPlan, setStudyPlan] = useState<any>(null);
  const [isPlanLoading, setIsPlanLoading] = useState(false);

  // --- MODEL 4: INTERVIEW COACH STATE ---
  const [interviewDomain, setInterviewDomain] = useState("Frontend");
  const [interviewQuestion, setInterviewQuestion] = useState("Explain how Virtual DOM reconciliation works in React.");
  const [candidateAnswer, setCandidateAnswer] = useState("");
  const [interviewFeedback, setInterviewFeedback] = useState<any>(null);
  const [isInterviewLoading, setIsInterviewLoading] = useState(false);

  // --- MODEL 5: CODE REVIEWER STATE ---
  const [codeToReview, setCodeToReview] = useState(`function calculateFactorial(num) {\n  let result = 1;\n  for(let i = 2; i <= num; i++) {\n    result = result * i;\n  }\n  return result;\n}`);
  const [codeLanguage, setCodeLanguage] = useState("javascript");
  const [reviewResult, setReviewResult] = useState<any>(null);
  const [isReviewLoading, setIsReviewLoading] = useState(false);

  // --- HANDLERS ---
  const handleSendTutor = async () => {
    if (!inputVal.trim()) return;
    const userMsg = { role: "user" as const, content: inputVal };
    const updated = [...messages, userMsg];
    setMessages(updated);
    setInputVal("");
    setIsTutorLoading(true);

    try {
      const response = await getAITutorResponse(updated);
      setMessages([...updated, { role: "model" as const, content: response }]);
    } catch (err: any) {
      setMessages([...updated, { role: "model" as const, content: `Error: ${err.message}` }]);
    } finally {
      setIsTutorLoading(false);
    }
  };

  const handleGenerateQuiz = async () => {
    setIsQuizLoading(true);
    setQuizSubmitted(false);
    setQuizScores({});
    try {
      const data = await generateQuiz(quizTopic, quizDiff, quizCount);
      setQuizQuestions(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsQuizLoading(false);
    }
  };

  const handleQuizAnswer = (qIdx: number, oIdx: number) => {
    setQuizScores({ ...quizScores, [qIdx]: oIdx });
  };

  const handleGenerateStudyPlan = async () => {
    setIsPlanLoading(true);
    try {
      const data = await generateStudyPlan(studyGoal, studyDeadline, studyHours);
      setStudyPlan(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsPlanLoading(false);
    }
  };

  const handleEvaluateInterview = async () => {
    setIsInterviewLoading(true);
    try {
      const feedback = await getInterviewFeedback(interviewDomain, interviewQuestion, candidateAnswer);
      setInterviewFeedback(feedback);
    } catch (err) {
      console.error(err);
    } finally {
      setIsInterviewLoading(false);
    }
  };

  const handleCodeReview = async () => {
    setIsReviewLoading(true);
    try {
      const result = await reviewCode(codeToReview, codeLanguage);
      setReviewResult(result);
    } catch (err) {
      console.error(err);
    } finally {
      setIsReviewLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg relative pt-20 flex flex-col h-screen overflow-hidden">
      <Navbar />

      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Left Hub Sidebar navigation */}
        <aside className="w-full md:w-72 bg-brand-sec/80 border-r border-white/5 flex flex-col justify-between shrink-0">
          <div className="p-4 border-b border-white/5">
            <div className="flex items-center gap-2 text-cyan-400">
              <Sparkles className="w-5 h-5 animate-spin" style={{ animationDuration: "8s" }} />
              <h2 className="text-sm font-bold text-white uppercase tracking-wider font-sora">NEXORA AI HUB</h2>
            </div>
            <p className="text-[11px] text-gray-500 font-poppins mt-1">Access AI-powered tutoring & coding tools.</p>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-2">
            {[
              { id: "tutor", name: "AI Tutor Copilot", desc: "Interact 24/7 with our AI tutor", icon: MessageSquare },
              { id: "quiz", name: "AI Quiz Generator", desc: "Generate timed dynamic tests", icon: CheckCircle },
              { id: "planner", name: "AI Study Planner", desc: "Formulate week-by-week goals", icon: Calendar },
              { id: "interview", name: "AI Interview Coach", desc: "Practice technical interview sets", icon: UserCheck },
              { id: "review", name: "AI Code Reviewer", desc: "Evaluate complexities & optimizations", icon: FileCode }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`w-full text-left p-3.5 rounded-xl border transition-all duration-300 ${
                  activeTab === tab.id
                    ? "bg-indigo-600/10 border-indigo-500/50"
                    : "bg-white/5 border-transparent hover:bg-white/10"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center ${activeTab === tab.id ? "text-cyan-400" : "text-gray-400"}`}>
                    <tab.icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-white leading-snug">{tab.name}</h4>
                    <p className="text-[9px] sm:text-[10px] text-gray-500 font-poppins">{tab.desc}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="p-4 border-t border-white/5 bg-black/20 text-xs text-gray-500 text-center font-mono">
            Gemini-1.5-Flash active.
          </div>
        </aside>

        {/* Right Hub content workspace */}
        <main className="flex-1 overflow-y-auto p-6 bg-brand-bg flex flex-col justify-between">
          <div className="max-w-4xl mx-auto w-full flex-1 flex flex-col justify-between">
            
            {/* MODEL 1: TUTOR WORKSPACE */}
            {activeTab === "tutor" && (
              <div className="flex flex-col h-full justify-between">
                <div className="border-b border-white/5 pb-4 mb-4">
                  <h1 className="text-xl font-bold text-white font-sora flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-indigo-400" />
                    AI Tutor Copilot
                  </h1>
                  <p className="text-xs text-gray-400 font-poppins">Get dynamic explanations, code snippets, and master technical edge cases.</p>
                </div>

                <div className="flex-1 space-y-4 overflow-y-auto pr-2 min-h-[300px] mb-6">
                  {messages.map((msg, idx) => (
                    <div
                      key={idx}
                      className={`flex gap-3 max-w-[85%] ${msg.role === "user" ? "ml-auto flex-row-reverse" : ""}`}
                    >
                      <div className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center font-bold text-xs ${
                        msg.role === "user" ? "bg-indigo-600/30 text-indigo-300" : "bg-cyan-600/30 text-cyan-300"
                      }`}>
                        {msg.role === "user" ? "ME" : "AI"}
                      </div>
                      <div className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                        msg.role === "user"
                          ? "bg-indigo-600/10 border border-indigo-500/20 text-white"
                          : "bg-white/5 border border-white/5 text-gray-300"
                      }`}>
                        <p className="whitespace-pre-wrap">{msg.content}</p>
                      </div>
                    </div>
                  ))}
                  {isTutorLoading && (
                    <div className="flex gap-3 max-w-[80%]">
                      <div className="w-8 h-8 rounded-full bg-cyan-600/30 text-cyan-300 flex items-center justify-center font-bold text-xs">AI</div>
                      <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-xs text-gray-500 font-mono animate-pulse">
                        Thinking...
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex gap-3 bg-white/5 border border-white/10 rounded-2xl p-2 shrink-0">
                  <input
                    type="text"
                    value={inputVal}
                    onChange={(e) => setInputVal(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSendTutor()}
                    placeholder="Type technical question here..."
                    className="flex-1 bg-transparent px-4 text-xs sm:text-sm text-white outline-none border-none"
                  />
                  <button
                    onClick={handleSendTutor}
                    className="btn-primary p-3 rounded-xl text-white"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* MODEL 2: QUIZ GENERATOR */}
            {activeTab === "quiz" && (
              <div className="space-y-6">
                <div className="border-b border-white/5 pb-4">
                  <h1 className="text-xl font-bold text-white font-sora flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    AI Quiz Generator
                  </h1>
                  <p className="text-xs text-gray-400 font-poppins">Enter any topic and difficulty to generate dynamic MCQ assessments.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-white/5 p-4 rounded-2xl border border-white/5">
                  <div>
                    <label className="text-[10px] text-gray-400 font-bold uppercase tracking-widest block mb-1.5">Topic</label>
                    <input
                      type="text"
                      value={quizTopic}
                      onChange={(e) => setQuizTopic(e.target.value)}
                      className="w-full bg-brand-sec border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-gray-400 font-bold uppercase tracking-widest block mb-1.5">Difficulty</label>
                    <select
                      value={quizDiff}
                      onChange={(e) => setQuizDiff(e.target.value)}
                      className="w-full bg-brand-sec border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none"
                    >
                      <option value="beginner">Beginner</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="advanced">Advanced</option>
                    </select>
                  </div>
                  <div className="flex items-end">
                    <button
                      onClick={handleGenerateQuiz}
                      disabled={isQuizLoading}
                      className="w-full btn-primary py-2 rounded-xl text-xs font-bold text-white"
                    >
                      {isQuizLoading ? "Generating..." : "Generate Quiz"}
                    </button>
                  </div>
                </div>

                {/* Render generated quiz questions */}
                {quizQuestions.length > 0 && (
                  <div className="space-y-6">
                    {quizQuestions.map((q, qIdx) => (
                      <div key={qIdx} className="glass-card p-5 rounded-2xl border border-white/5">
                        <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-widest font-mono">Question {qIdx + 1}</span>
                        <h4 className="text-sm font-bold text-white mt-2 mb-4">{q.question}</h4>
                        <div className="space-y-2">
                          {q.options.map((opt: any, oIdx: number) => {
                            const isSelected = quizScores[qIdx] === oIdx;
                            const showCorrect = quizSubmitted && opt.isCorrect;
                            const showWrong = quizSubmitted && isSelected && !opt.isCorrect;
                            
                            return (
                              <button
                                key={oIdx}
                                onClick={() => !quizSubmitted && handleQuizAnswer(qIdx, oIdx)}
                                className={`w-full text-left p-3 rounded-xl border text-xs transition-colors flex justify-between items-center ${
                                  showCorrect
                                    ? "bg-green-500/10 border-green-500/50 text-white"
                                    : showWrong
                                    ? "bg-red-500/10 border-red-500/50 text-white"
                                    : isSelected
                                    ? "bg-indigo-600/20 border-indigo-500/50 text-white"
                                    : "bg-white/5 border-transparent text-gray-300 hover:bg-white/10"
                                }`}
                              >
                                <span>{opt.text}</span>
                                {showCorrect && <CheckCircle className="w-4 h-4 text-green-400" />}
                                {showWrong && <AlertCircle className="w-4 h-4 text-red-400" />}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}

                    {!quizSubmitted && (
                      <button
                        onClick={() => setQuizSubmitted(true)}
                        className="w-full btn-primary py-3 rounded-xl font-bold text-xs"
                      >
                        Submit Answers
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* MODEL 3: STUDY PLANNER */}
            {activeTab === "planner" && (
              <div className="space-y-6">
                <div className="border-b border-white/5 pb-4">
                  <h1 className="text-xl font-bold text-white font-sora flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-pink-400" />
                    AI Study Planner
                  </h1>
                  <p className="text-xs text-gray-400 font-poppins">Enter your study objective, available weekly hours, and target deadline to generate a visual roadmap.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-white/5 p-4 rounded-2xl border border-white/5">
                  <div className="md:col-span-2">
                    <label className="text-[10px] text-gray-400 font-bold uppercase tracking-widest block mb-1.5">Study Goal</label>
                    <input
                      type="text"
                      value={studyGoal}
                      onChange={(e) => setStudyGoal(e.target.value)}
                      className="w-full bg-brand-sec border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-gray-400 font-bold uppercase tracking-widest block mb-1.5">Weekly Hours</label>
                    <input
                      type="number"
                      value={studyHours}
                      onChange={(e) => setStudyHours(Number(e.target.value))}
                      className="w-full bg-brand-sec border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div className="flex items-end">
                    <button
                      onClick={handleGenerateStudyPlan}
                      disabled={isPlanLoading}
                      className="w-full btn-primary py-2.5 rounded-xl text-xs font-bold text-white"
                    >
                      {isPlanLoading ? "Generating..." : "Generate Plan"}
                    </button>
                  </div>
                </div>

                {studyPlan && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-bold text-white font-sora">{studyPlan.title}</h3>
                    <div className="space-y-4">
                      {studyPlan.weeks.map((week: any, idx: number) => (
                        <div key={idx} className="glass-card p-5 rounded-2xl border border-white/5 flex gap-4">
                          <div className="w-10 h-10 rounded-xl bg-pink-500/10 text-pink-400 font-bold flex items-center justify-center shrink-0">
                            W{idx + 1}
                          </div>
                          <div className="space-y-1">
                            <h4 className="text-sm font-bold text-white">{week.week}</h4>
                            <p className="text-xs text-gray-400">Total Hours Target: {week.hoursNeeded} Hours</p>
                            <div className="flex flex-wrap gap-2 mt-2.5">
                              {week.topics.map((t: string, tIdx: number) => (
                                <span key={tIdx} className="text-[10px] bg-white/5 border border-white/5 text-gray-300 px-2 py-0.5 rounded-md">
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* MODEL 4: INTERVIEW COACH */}
            {activeTab === "interview" && (
              <div className="space-y-6">
                <div className="border-b border-white/5 pb-4">
                  <h1 className="text-xl font-bold text-white font-sora flex items-center gap-2">
                    <UserCheck className="w-5 h-5 text-purple-400" />
                    AI Interview Coach
                  </h1>
                  <p className="text-xs text-gray-400 font-poppins">Practice realistic technical interview challenges with automated evaluation metrics.</p>
                </div>

                <div className="glass-card p-5 rounded-2xl border border-white/5 space-y-4">
                  <div>
                    <label className="text-[10px] text-gray-400 font-bold uppercase tracking-widest block mb-1.5">Interview domain</label>
                    <select
                      value={interviewDomain}
                      onChange={(e) => setInterviewDomain(e.target.value)}
                      className="bg-brand-sec border border-white/10 rounded-xl px-3 py-1.5 text-xs text-gray-300 focus:outline-none"
                    >
                      <option value="Frontend">Frontend Developer</option>
                      <option value="Backend">Backend Developer</option>
                      <option value="DSA">Data Structures & Algorithms</option>
                      <option value="AI/ML">Machine Learning / AI Engineering</option>
                    </select>
                  </div>

                  <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">Question Prompt</span>
                    <p className="text-xs sm:text-sm font-bold text-white mt-1">{interviewQuestion}</p>
                  </div>

                  <div>
                    <label className="text-[10px] text-gray-400 font-bold uppercase tracking-widest block mb-1.5">Your Response</label>
                    <textarea
                      value={candidateAnswer}
                      onChange={(e) => setCandidateAnswer(e.target.value)}
                      placeholder="Explain Virtual DOM reconciliation in detail..."
                      className="w-full h-32 bg-brand-sec border border-white/10 rounded-xl p-4 text-xs sm:text-sm text-white focus:outline-none font-poppins"
                    />
                  </div>

                  <button
                    onClick={handleEvaluateInterview}
                    disabled={isInterviewLoading}
                    className="btn-primary w-full py-2.5 rounded-xl text-xs font-bold text-white flex items-center justify-center gap-1.5"
                  >
                    {isInterviewLoading ? "Evaluating..." : "Evaluate Answer"}
                  </button>
                </div>

                {interviewFeedback && (
                  <div className="glass-card bg-green-500/5 p-5 rounded-2xl border border-green-500/20 space-y-4">
                    <div className="flex justify-between items-center border-b border-green-500/10 pb-3">
                      <span className="text-xs font-bold text-green-400 uppercase tracking-widest">Coaching Evaluation</span>
                      <span className="text-sm font-extrabold text-green-400">Score: {interviewFeedback.score}/100</span>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-white">Strengths</h4>
                      <ul className="list-disc pl-4 text-xs text-gray-300 space-y-1">
                        {interviewFeedback.strengths.map((s: string, idx: number) => <li key={idx}>{s}</li>)}
                      </ul>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-white">Suggestions for Improvement</h4>
                      <p className="text-xs text-gray-400 leading-relaxed">{interviewFeedback.suggestion}</p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* MODEL 5: CODE REVIEWER */}
            {activeTab === "review" && (
              <div className="space-y-6">
                <div className="border-b border-white/5 pb-4">
                  <h1 className="text-xl font-bold text-white font-sora flex items-center gap-2">
                    <Terminal className="w-5 h-5 text-cyan-400" />
                    AI Code Reviewer
                  </h1>
                  <p className="text-xs text-gray-400 font-poppins">Analyze static time-complexity, edge bugs, and best optimizations.</p>
                </div>

                <div className="glass-card p-5 rounded-2xl border border-white/5 space-y-4">
                  <div className="flex justify-between items-center">
                    <select
                      value={codeLanguage}
                      onChange={(e) => setCodeLanguage(e.target.value)}
                      className="bg-brand-sec border border-white/10 rounded-xl px-3 py-1.5 text-xs text-gray-300 font-mono focus:outline-none"
                    >
                      <option value="javascript">JavaScript</option>
                      <option value="python">Python</option>
                      <option value="cpp">C++</option>
                      <option value="java">Java</option>
                    </select>
                  </div>

                  <textarea
                    value={codeToReview}
                    onChange={(e) => setCodeToReview(e.target.value)}
                    className="w-full h-44 bg-black/45 border border-white/10 rounded-xl p-4 text-xs font-mono text-gray-300 focus:outline-none leading-relaxed"
                  />

                  <button
                    onClick={handleCodeReview}
                    disabled={isReviewLoading}
                    className="btn-primary w-full py-2.5 rounded-xl text-xs font-bold text-white"
                  >
                    {isReviewLoading ? "Analyzing..." : "Review Code"}
                  </button>
                </div>

                {reviewResult && (
                  <div className="glass-card bg-indigo-950/15 p-5 rounded-2xl border border-white/5 space-y-4">
                    <div className="flex justify-between items-center border-b border-white/5 pb-3">
                      <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Complexity Metrics</span>
                      <span className="text-xs text-gray-400 font-mono">{reviewResult.complexity}</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <h4 className="text-xs font-bold text-red-400">Potential Bugs</h4>
                        <ul className="list-disc pl-4 text-xs text-gray-300 space-y-1">
                          {reviewResult.bugs.map((b: string, idx: number) => <li key={idx}>{b}</li>)}
                        </ul>
                      </div>
                      <div className="space-y-2">
                        <h4 className="text-xs font-bold text-indigo-400">Optimizations</h4>
                        <ul className="list-disc pl-4 text-xs text-gray-300 space-y-1">
                          {reviewResult.optimizations.map((o: string, idx: number) => <li key={idx}>{o}</li>)}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

          </div>
        </main>
      </div>
    </div>
  );
}
