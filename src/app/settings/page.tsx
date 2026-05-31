"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Settings, Shield, User, Bell, Database, CheckCircle2 } from "lucide-react";

export default function SettingsPage() {
  const router = useRouter();
  const [name, setName] = useState("Alex Dev");
  const [email, setEmail] = useState("alex@nexora.ai");
  const [role, setRole] = useState("student");
  const [notifications, setNotifications] = useState(true);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem("nexora_user");
    if (storedUser) {
      const parsed = JSON.parse(storedUser);
      setName(parsed.name || "Alex Dev");
      setEmail(parsed.email || "alex@nexora.ai");
      setRole(parsed.role || "student");
    }
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const storedUser = localStorage.getItem("nexora_user");
    if (storedUser) {
      const parsed = JSON.parse(storedUser);
      parsed.name = name;
      parsed.email = email;
      parsed.role = role;
      localStorage.setItem("nexora_user", JSON.stringify(parsed));
    }
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      // Hard redirect to correctly load the new sidebar & navbar links instantly
      window.location.href = role === "instructor" ? "/admin" : "/dashboard";
    }, 1000);
  };

  return (
    <DashboardLayout>
      <div className="space-y-8 w-full max-w-full">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-sora font-extrabold text-white">System Settings</h1>
          <p className="text-sm text-gray-400 font-poppins mt-1">Configure profile metrics, credentials, and offline testing preferences.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Navigation Sidebar */}
          <div className="space-y-3 lg:col-span-1">
            {[
              { name: "Account Details", icon: User, active: true },
              { name: "Notifications Settings", icon: Bell, active: false },
              { name: "System Integration API", icon: Database, active: false },
              { name: "Permissions & Security", icon: Shield, active: false }
            ].map((tab, idx) => (
              <button
                key={idx}
                className={`w-full text-left px-5 py-3 rounded-xl transition-all duration-300 font-poppins font-medium flex items-center gap-3 ${
                  tab.active
                    ? "bg-gradient-to-r from-indigo-500/20 to-cyan-500/20 border border-indigo-500/30 text-white"
                    : "bg-white/5 border border-transparent text-gray-400 hover:text-white"
                }`}
              >
                <tab.icon className="w-4 h-4 text-cyan-400" />
                <span className="text-xs">{tab.name}</span>
              </button>
            ))}
          </div>

          {/* Form workspace */}
          <div className="glass-card p-8 rounded-2xl border border-white/5 lg:col-span-2 space-y-6">
            <h3 className="text-lg font-sora font-bold text-white mb-4">Account Configuration</h3>
            
            <form onSubmit={handleSave} className="space-y-6">
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] text-gray-400 font-bold block uppercase tracking-wider mb-2">Display Name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="block w-full px-4 py-2.5 border border-white/10 rounded-xl bg-white/5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all sm:text-sm font-poppins"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-gray-400 font-bold block uppercase tracking-wider mb-2">Email Address</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="block w-full px-4 py-2.5 border border-white/10 rounded-xl bg-white/5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all sm:text-sm font-poppins"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] text-gray-400 font-bold block uppercase tracking-wider mb-2">User Profile Role</label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="block w-full px-4 py-2.5 border border-white/10 rounded-xl bg-brand-sec text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all sm:text-sm font-poppins cursor-pointer"
                  >
                    <option value="student">Student Profile</option>
                    <option value="instructor">Instructor / Admin Profile</option>
                  </select>
                </div>

                <div className="flex items-center justify-between p-4 bg-white/5 border border-white/5 rounded-xl">
                  <div>
                    <h4 className="text-xs font-bold text-white">Daily study reminder alerts</h4>
                    <p className="text-[10px] text-gray-500 font-poppins mt-1">Receive system triggers to maintain streak metrics.</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={notifications}
                    onChange={(e) => setNotifications(e.target.checked)}
                    className="h-4 w-4 rounded border-gray-600 bg-gray-700 text-indigo-500 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div className="flex justify-between items-center mt-8">
                {saved && (
                  <span className="flex items-center gap-1.5 text-xs text-green-400 font-poppins font-semibold">
                    <CheckCircle2 className="w-4 h-4" /> Config saved!
                  </span>
                )}
                <div className="flex-1" />
                <button
                  type="submit"
                  className="btn-primary px-6 py-2.5 rounded-xl text-xs font-semibold text-white font-poppins shrink-0"
                >
                  Save Configuration
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
