"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Mail, MessageSquare, Send, CheckCircle, ArrowRight, User } from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setName("");
      setEmail("");
      setMessage("");
    }, 1500);
  };

  return (
    <div className="relative min-h-screen bg-brand-bg text-white overflow-x-hidden flex flex-col">
      <Navbar />

      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <main className="flex-1 w-full max-w-full px-4 sm:px-6 lg:px-8 py-32 flex flex-col items-center">
        <div className="text-center max-w-2xl mb-16">
          <span className="text-xs font-extrabold text-cyan-400 uppercase tracking-widest bg-cyan-400/10 px-4 py-2 rounded-full font-poppins">
            Reach Out to Support
          </span>
          <h1 className="text-4xl sm:text-5xl font-sora font-extrabold text-white mt-6 leading-tight">
            How Can We Help?
          </h1>
          <p className="text-sm sm:text-base text-gray-400 font-poppins mt-3">
            Have questions about compiler integrations, API telemetry, or enterprise study plans? Our product team is standing by.
          </p>
        </div>

        <div className="w-full max-w-xl glass-card p-8 rounded-2xl border border-white/10 shadow-2xl relative">
          {isSubmitted ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 rounded-full bg-success/20 text-success flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-sora font-bold text-white">Ticket Submitted Successfully</h3>
              <p className="text-xs sm:text-sm text-gray-400 font-poppins max-w-sm mx-auto leading-relaxed">
                Thank you! Your ticket has been logged in our cohort pipeline. One of our engineers will reply shortly.
              </p>
              <button
                onClick={() => setIsSubmitted(false)}
                className="btn-primary px-6 py-2.5 rounded-xl text-xs font-semibold text-white mt-6 font-poppins"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4">
                {/* Name */}
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-gray-500" />
                  </div>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="block w-full pl-10 pr-3 py-3 border border-white/10 rounded-xl bg-white/5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all sm:text-sm"
                    placeholder="Your Name"
                  />
                </div>

                {/* Email */}
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-gray-500" />
                  </div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="block w-full pl-10 pr-3 py-3 border border-white/10 rounded-xl bg-white/5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all sm:text-sm"
                    placeholder="Your Email"
                  />
                </div>

                {/* Message */}
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 pt-3 flex items-start pointer-events-none">
                    <MessageSquare className="h-5 w-5 text-gray-500" />
                  </div>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="block w-full pl-10 pr-3 py-3 border border-white/10 rounded-xl bg-white/5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all sm:text-sm"
                    placeholder="How can we help you?"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-primary flex justify-center items-center py-3 px-4 rounded-xl text-sm font-semibold text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-poppins"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    Send Message
                    <Send className="ml-2 w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </main>

      <footer className="bg-brand-sec/80 border-t border-white/5 py-12 text-center text-xs text-gray-600">
        © 2026 NEXORA AI Inc. Master Skills. Build Software. Evolve Careers.
      </footer>
    </div>
  );
}
