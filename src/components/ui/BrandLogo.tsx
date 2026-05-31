import React from "react";

interface BrandLogoProps {
  className?: string;
  showText?: boolean;
  size?: "sm" | "md" | "lg" | "xl";
}

export function BrandLogoIcon({ size = "md", className = "" }: { size?: string; className?: string }) {
  const dimensions = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-20 h-20",
    xl: "w-32 h-32",
  }[size as "sm" | "md" | "lg" | "xl"] || "w-12 h-12";

  return (
    <svg
      className={`${dimensions} ${className}`}
      viewBox="0 0 500 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="nexoraGrad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#06B6D4" /> {/* Cyan */}
          <stop offset="50%" stopColor="#6366F1" /> {/* Indigo */}
          <stop offset="100%" stopColor="#8B5CF6" /> {/* Purple */}
        </linearGradient>
        <filter id="glow" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Graduation Cap Peak on Left Stem */}
      <path
        d="M190 115 L260 75 L330 115 L260 155 Z"
        fill="url(#nexoraGrad)"
        filter="url(#glow)"
      />
      <path
        d="M260 155 L260 185 M190 115 L190 170 M200 170 L180 170"
        stroke="url(#nexoraGrad)"
        strokeWidth="12"
        strokeLinecap="round"
      />
      {/* Tassel */}
      <path
        d="M190 140 L165 175 L165 210"
        stroke="url(#nexoraGrad)"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <polygon
        points="158,210 172,210 165,230"
        fill="url(#nexoraGrad)"
      />

      {/* Main N Shape Body */}
      <path
        d="M190 185 
           L190 400 
           L240 400 
           L240 240 
           L330 380 
           C360 420, 420 400, 420 340 
           L420 180"
        stroke="url(#nexoraGrad)"
        strokeWidth="48"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#glow)"
      />

      {/* Futuristic Right Circuits Streaks / Network Nodes */}
      {/* Circle Node 1 */}
      <circle cx="420" cy="130" r="14" fill="url(#nexoraGrad)" />
      <path d="M420 144 L420 180" stroke="url(#nexoraGrad)" strokeWidth="6" />

      {/* Circle Node 2 */}
      <circle cx="455" cy="180" r="12" fill="url(#nexoraGrad)" />
      <path d="M455 192 L455 240 L420 270" stroke="url(#nexoraGrad)" strokeWidth="5" />

      {/* Circle Node 3 */}
      <circle cx="485" cy="220" r="10" fill="url(#nexoraGrad)" />
      <path d="M485 230 L485 270 L420 315" stroke="url(#nexoraGrad)" strokeWidth="4" />
    </svg>
  );
}

export function BrandLogo({ className = "", showText = true, size = "md" }: BrandLogoProps) {
  const fontSizes = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-4xl",
    xl: "text-6xl",
  }[size as "sm" | "md" | "lg" | "xl"] || "text-2xl";

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      <BrandLogoIcon size={size} />
      {showText && (
        <div className="flex flex-col justify-center">
          <span
            className={`${fontSizes} font-sora font-extrabold tracking-wider bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent flex items-center`}
            style={{ fontFamily: "var(--font-sora)" }}
          >
            NEX
            <span className="text-cyan-400 inline-block font-black relative px-0.5 mx-0.5 select-none transform hover:scale-110 transition-transform">
              X
            </span>
            ORA
          </span>
          <span className="text-[7px] md:text-[9px] tracking-[0.25em] font-semibold text-gray-400 uppercase font-poppins">
            Learn. Build. Evolve.
          </span>
        </div>
      )}
    </div>
  );
}
