import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NEXORA | AI-Powered Learning Management System & Coding Platform",
  description: "Accelerate your career in technology with NEXORA. Master software engineering, frontend, backend, AI and machine learning through smart study planning, interactive coding challenges, and personal AI tutors.",
  keywords: "EdTech, LMS, Coding Platform, AI Tutor, LeetCode clone, Coursera, Next.js, Developer Courses",
  authors: [{ name: "Nexora Team" }],
  openGraph: {
    title: "NEXORA | AI-Powered Learning & Coding Arena",
    description: "Accelerate your developer skills with personal AI guidance and immersive coding challenges.",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full bg-brand-bg scroll-smooth">
      <body className="h-full bg-brand-bg text-gray-100 antialiased flex flex-col font-inter">
        {children}
      </body>
    </html>
  );
}
