"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Menu, X, ArrowRight, User as UserIcon, LogOut } from "lucide-react";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Authentication State persisted via localStorage
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<{ name: string; role: string } | null>(null);

  useEffect(() => {
    // Read session on mount and route changes
    const storedUser = localStorage.getItem("nexora_user");
    if (storedUser) {
      setIsLoggedIn(true);
      setUser(JSON.parse(storedUser));
    } else {
      setIsLoggedIn(false);
      setUser(null);
    }
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("nexora_user");
    setIsLoggedIn(false);
    setUser(null);
    router.push("/");
  };

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Learning", href: "/dashboard" },
    { name: "Coding Arena", href: "/coding-arena" },
    { name: "AI Workbench", href: "/ai" },
    { name: "Instructor Panel", href: "/admin" }
  ];

  const filteredNavLinks = navLinks.filter((link) => {
    if (!isLoggedIn) {
      return link.name === "Home";
    }
    
    const userRole = user?.role || "student";
    
    if (link.name === "Instructor Panel") {
      return userRole === "instructor" || userRole === "admin";
    }
    if (link.name === "Learning") {
      return userRole === "student";
    }
    
    return true;
  });

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-brand-bg/80 backdrop-blur-md border-b border-white/5 py-3 shadow-lg"
          : "bg-transparent py-5"
      }`}
    >
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center">
            <BrandLogo size="md" />
          </Link>
  
          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            {filteredNavLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative font-poppins text-sm font-medium tracking-wide transition-colors duration-300 hover:text-cyan-400 ${
                    isActive ? "text-cyan-400" : "text-gray-300"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-400 to-indigo-500 rounded-full" />
                  )}
                </Link>
              );
            })}
          </div>
  
          {/* Access / Profile Trigger Buttons */}
          <div className="hidden md:flex items-center gap-4">
            {isLoggedIn ? (
              <div className="flex items-center gap-4">
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-gray-400 hover:text-white transition-colors duration-300"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
                <Link
                  href="/profile"
                  className="w-10 h-10 rounded-full bg-indigo-600/30 border border-indigo-500/50 flex items-center justify-center text-indigo-300 font-bold select-none cursor-pointer hover:bg-indigo-600/50 transition-colors"
                >
                  {user?.name ? user.name.slice(0, 2).toUpperCase() : "NX"}
                </Link>
              </div>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-sm font-medium text-gray-300 hover:text-white transition-colors duration-300"
                >
                  Login
                </Link>
                <Link
                  href="/login"
                  className="btn-primary flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white"
                >
                  Get Started
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </>
            )}
          </div>
  
          {/* Mobile Menu Toggle button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
  
      {/* Mobile Drawer menu Panel */}
      {isOpen && (
        <div className="md:hidden bg-brand-bg/95 border-b border-white/5 backdrop-blur-lg transition-all duration-300">
          <div className="px-4 pt-2 pb-6 space-y-2 sm:px-3">
            {filteredNavLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`block px-3 py-2.5 rounded-lg text-base font-medium font-poppins ${
                    isActive
                      ? "text-cyan-400 bg-white/5"
                      : "text-gray-300 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            <div className="pt-4 border-t border-white/5 flex flex-col gap-3">
              {isLoggedIn ? (
                <div className="flex items-center justify-between px-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-indigo-600/30 border border-indigo-500/50 flex items-center justify-center text-indigo-300 font-bold">
                      {user?.name ? user.name.slice(0, 2).toUpperCase() : "NX"}
                    </div>
                    <span className="text-sm font-medium text-gray-200">{user?.name || "Nexora User"}</span>
                  </div>
                  <button
                    onClick={() => {
                      handleLogout();
                      setIsOpen(false);
                    }}
                    className="p-2 text-gray-400 hover:text-white"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setIsOpen(false)}
                    className="w-full text-center py-2 text-sm font-medium text-gray-300 hover:text-white"
                  >
                    Login
                  </Link>
                  <Link
                    href="/login"
                    onClick={() => setIsOpen(false)}
                    className="btn-primary w-full text-center py-3 rounded-xl text-sm font-semibold text-white flex justify-center"
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
