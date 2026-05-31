"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Award, Download, Share2, ShieldCheck, CheckCircle2 } from "lucide-react";

export default function StudentCertificatesShelf() {
  const credentials = [
    {
      id: "NX-AIP-7023",
      title: "Generative AI Developer Certification",
      course: "Full-Stack AI Application Development",
      issued: "May 28, 2026",
      hash: "8a4f912c3b5d7e6f"
    },
    {
      id: "NX-NJS-5421",
      title: "Next.js Production Architectures",
      course: "Next.js 16 Production Architectures",
      issued: "April 15, 2026",
      hash: "3c9d7a2f5e8b1d4c"
    }
  ];

  const handlePrint = (title: string) => {
    alert(`Printing stylized credential document for: ${title}`);
  };

  return (
    <DashboardLayout>
      <div className="space-y-8 w-full max-w-full">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-sora font-extrabold text-white">Award Shelf</h1>
          <p className="text-sm text-gray-400 font-poppins mt-1">Review, print, and share your dynamic, verified career credentials.</p>
        </div>

        {/* Certificate list */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-full">
          {credentials.map((cred) => (
            <div key={cred.id} className="glass-card p-6 sm:p-8 rounded-2xl border border-white/10 flex flex-col justify-between space-y-6 relative overflow-hidden group">
              {/* Background badge overlay */}
              <Award className="absolute right-[-20px] bottom-[-20px] w-48 h-48 text-indigo-500/5 -z-10 group-hover:scale-110 duration-500" />
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2 text-xs font-poppins font-medium text-cyan-400">
                    <ShieldCheck className="w-4 h-4" /> Verified Credentials
                  </div>
                  <span className="text-[10px] text-gray-500 font-mono">ID: {cred.id}</span>
                </div>
                <h3 className="text-xl font-sora font-bold text-white leading-snug">{cred.title}</h3>
                <p className="text-xs text-gray-400 font-poppins">{cred.course}</p>
              </div>

              <div className="border-t border-white/5 pt-4 space-y-3">
                <div className="flex justify-between text-xs text-gray-500 font-poppins">
                  <span>Issued Date:</span>
                  <span className="text-white font-bold">{cred.issued}</span>
                </div>
                <div className="flex justify-between text-xs text-gray-500 font-mono">
                  <span>Verifiable Hash:</span>
                  <span className="text-indigo-400 font-bold">{cred.hash}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  onClick={() => handlePrint(cred.title)}
                  className="btn-secondary py-2.5 rounded-xl text-xs font-semibold text-gray-300 hover:text-white flex justify-center items-center gap-2 font-poppins"
                >
                  <Download className="w-3.5 h-3.5" /> Download PDF
                </button>
                <button
                  onClick={() => alert("Copied credential link to clipboard!")}
                  className="btn-primary py-2.5 rounded-xl text-xs font-semibold text-white flex justify-center items-center gap-2 font-poppins"
                >
                  <Share2 className="w-3.5 h-3.5" /> Share Creds
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
