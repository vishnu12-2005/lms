"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLogo } from "@/components/ui/BrandLogo";
import {
  LayoutDashboard,
  BookOpen,
  FileCode,
  GraduationCap,
  TrendingUp,
  Sparkles,
  Award,
  MessageSquare,
  Users,
  Calendar,
  User,
  Settings,
  Shield,
  Code2,
  Bookmark,
  LogOut
} from "lucide-react";

export function DashboardSidebar() {
  const pathname = usePathname();
  const [user, setUser] = React.useState<any>(null);

  React.useEffect(() => {
    const storedUser = localStorage.getItem("nexora_user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const userRole = user?.role || "student";

  const links = [
    {
      title: "STUDENT WORKSPACE",
      items: [
        { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
        { name: "My Courses", href: "/dashboard/courses", icon: BookOpen },
        { name: "Coding Arena", href: "/coding-arena", icon: Code2 },
        { name: "Assignments", href: "/dashboard/assignments", icon: FileCode },
        { name: "Quizzes", href: "/dashboard/quizzes", icon: Bookmark },
        { name: "Certificates", href: "/dashboard/certificates", icon: Award },
        { name: "Analytics", href: "/dashboard/analytics", icon: TrendingUp }
      ]
    },
    {
      title: "AI WORKBENCH",
      items: [
        { name: "AI Hub", href: "/ai", icon: Sparkles },
        { name: "AI Tutor", href: "/ai/tutor", icon: Sparkles },
        { name: "Quiz Generator", href: "/ai/quiz-generator", icon: Sparkles },
        { name: "Study Planner", href: "/ai/study-planner", icon: Sparkles },
        { name: "Interview Coach", href: "/ai/interview-coach", icon: Sparkles },
        { name: "Code Review", href: "/ai/code-review", icon: Sparkles }
      ]
    },
    {
      title: "COMMUNITY HUB",
      items: [
        { name: "Discussions", href: "/community/discussions", icon: MessageSquare },
        { name: "Study Groups", href: "/community/groups", icon: Users },
        { name: "Events", href: "/community/events", icon: Calendar }
      ]
    },
    {
      title: "ADMINISTRATOR",
      items: [
        { name: "Admin Panel", href: "/admin", icon: Shield },
        { name: "Manage Courses", href: "/admin/courses", icon: BookOpen },
        { name: "Create Course", href: "/admin/create-course", icon: Shield },
        { name: "Students", href: "/admin/students", icon: Users },
        { name: "Telemetry", href: "/admin/analytics", icon: TrendingUp }
      ]
    },
    {
      title: "ACCOUNT",
      items: [
        { name: "My Profile", href: "/profile", icon: User },
        { name: "Settings", href: "/settings", icon: Settings }
      ]
    }
  ];

  const filteredLinks = links
    .filter((group) => {
      if (group.title === "ADMINISTRATOR") {
        return userRole === "instructor" || userRole === "admin";
      }
      if (group.title === "STUDENT WORKSPACE") {
        return userRole === "student";
      }
      return true;
    })
    .map((group) => {
      if (group.title === "ADMINISTRATOR" && userRole === "instructor") {
        return { ...group, title: "INSTRUCTOR WORKSPACE" };
      }
      return group;
    });

  return (
    <aside className="w-64 border-r border-white/5 bg-brand-bg/50 backdrop-blur-xl h-screen flex flex-col fixed left-0 top-0 pt-20 pb-4 overflow-y-auto shrink-0 select-none z-30">
      <div className="px-6 mb-6">
        <div className="flex items-center gap-2 px-3 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-xl">
          <span className="text-xs text-indigo-400 font-extrabold uppercase tracking-widest">Active Streak: 🔥 {user?.streak ?? 8}</span>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-8">
        {filteredLinks.map((group, idx) => (
          <div key={idx} className="space-y-2">
            <span className="px-3 text-[10px] font-extrabold text-gray-500 tracking-widest uppercase">
              {group.title}
            </span>
            <div className="space-y-1">
              {group.items.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-poppins font-medium transition-all duration-300 ${
                      isActive
                        ? "bg-gradient-to-r from-indigo-500/20 to-cyan-500/20 border border-indigo-500/30 text-white"
                        : "text-gray-400 hover:text-white hover:bg-white/5 border border-transparent"
                    }`}
                  >
                    <link.icon className={`w-4 h-4 ${isActive ? "text-cyan-400" : "text-gray-400"}`} />
                    {link.name}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="px-4 mt-8 pt-4 border-t border-white/5">
        <Link
          href="/"
          className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-poppins font-medium text-red-400 hover:text-red-300 hover:bg-red-500/5 transition-all"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </Link>
      </div>
    </aside>
  );
}
