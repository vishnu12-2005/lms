"use client";

import React, { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { DashboardSidebar } from "@/components/layout/DashboardSidebar";
import { ShieldAlert, ArrowRight } from "lucide-react";
import Link from "next/link";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [accessDenied, setAccessDenied] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem("nexora_user");
    if (!storedUser) {
      router.push("/login");
    } else {
      const userObj = JSON.parse(storedUser);
      setUser(userObj);
      
      // Enforce instructor role-based permissions on administrative paths
      if (pathname.startsWith("/admin") && userObj.role !== "instructor") {
        setAccessDenied(true);
      } else {
        setAccessDenied(false);
      }
      setLoading(false);
    }
  }, [router, pathname]);

  if (loading) {
    return (
      <div className="min-h-screen bg-brand-bg flex justify-center items-center text-white font-poppins">
        <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (accessDenied) {
    return (
      <div className="relative min-h-screen bg-brand-bg overflow-x-hidden text-gray-100 flex flex-col justify-center items-center px-4 font-poppins">
        <Navbar />
        <div className="w-full max-w-md glass-card p-8 rounded-2xl border border-red-500/20 text-center space-y-6 shadow-2xl relative">
          <div className="w-16 h-16 rounded-full bg-red-500/10 text-red-400 flex items-center justify-center mx-auto mb-4">
            <ShieldAlert className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-sora font-extrabold text-white">Access Denied</h2>
          <p className="text-xs sm:text-sm text-gray-400 leading-relaxed max-w-sm mx-auto">
            Instructor permissions are required to access administrative telemetries. You can register as an Instructor or switch roles in Settings.
          </p>
          <div className="grid grid-cols-2 gap-3 pt-2">
            <Link
              href="/settings"
              className="btn-secondary py-2.5 rounded-xl text-xs font-semibold text-gray-300 hover:text-white flex justify-center items-center"
            >
              Go to Settings
            </Link>
            <Link
              href="/dashboard"
              className="btn-primary py-2.5 rounded-xl text-xs font-semibold text-white flex justify-center items-center gap-1.5"
            >
              My Dashboard
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-brand-bg overflow-x-hidden text-gray-100 flex flex-col">
      <Navbar />

      {/* Main Grid Wrapper */}
      <div className="flex flex-1 w-full max-w-full">
        {/* Sidebar placeholder wrapper so sidebar does not overlap content */}
        <div className="hidden lg:block w-64 shrink-0" />
        <DashboardSidebar />

        {/* Dynamic Nested Content Panels */}
        <main className="flex-1 w-full max-w-full px-4 sm:px-6 lg:px-8 py-24 overflow-x-hidden">
          {/* Background Glow */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[120px] -z-10 pointer-events-none" />
          <div className="absolute bottom-0 left-1/4 w-[450px] h-[450px] bg-cyan-500/5 rounded-full blur-[130px] -z-10 pointer-events-none" />
          
          <div className="w-full max-w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
