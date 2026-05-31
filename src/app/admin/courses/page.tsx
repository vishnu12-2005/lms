"use client";

import React from "react";
import Link from "next/link";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { BookOpen, Edit2, ShieldAlert, Award, Star, ArrowRight } from "lucide-react";

export default function AdminManageCoursesPage() {
  const coursesList = [
    { id: "fullstack-ai", title: "Full-Stack AI Application Development", category: "AI Engineering", enrollees: 4210, rating: "4.9" },
    { id: "nextjs-masters", title: "Next.js 16 Production Architectures", category: "Frontend", enrollees: 3890, rating: "4.8" },
    { id: "backend-distributed", title: "Distributed Backend & API Engineering", category: "Backend", enrollees: 2140, rating: "4.9" }
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8 w-full max-w-full">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-sora font-extrabold text-white flex items-center gap-2">
              <BookOpen className="w-8 h-8 text-indigo-400" /> Syllabus Course Editor
            </h1>
            <p className="text-sm text-gray-400 font-poppins mt-1">Review active courses, enrollees statistics, and publish updates securely.</p>
          </div>
          <Link href="/admin/create-course" className="btn-primary px-5 py-2.5 rounded-xl text-xs font-semibold text-white font-poppins flex items-center gap-2 shrink-0">
            Publish New Course
          </Link>
        </div>

        {/* List Table */}
        <div className="glass-card rounded-2xl border border-white/5 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5 text-[10px] text-gray-400 font-extrabold uppercase font-poppins">
                  <th className="p-4 pl-6">Course Name</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Total Students</th>
                  <th className="p-4">Rating</th>
                  <th className="p-4 pr-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {coursesList.map((c) => (
                  <tr key={c.id} className="border-b border-white/5 hover:bg-white/5 transition-all text-xs font-poppins">
                    <td className="p-4 pl-6 text-white font-bold">{c.title}</td>
                    <td className="p-4 text-gray-400">{c.category}</td>
                    <td className="p-4 text-cyan-400 font-semibold">{c.enrollees.toLocaleString()} Students</td>
                    <td className="p-4 text-yellow-400 font-bold">⭐ {c.rating}</td>
                    <td className="p-4 pr-6 text-right">
                      <Link href={`/course/${c.id}`} className="text-indigo-400 hover:text-indigo-300 font-semibold inline-flex items-center gap-1.5">
                        <Edit2 className="w-3.5 h-3.5" /> Edit Syllabus
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
