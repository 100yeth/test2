"use client";

import { useState } from "react";

export default function Hero() {
  const [query, setQuery] = useState("");

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-[#0a0a0a]">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-950/30 via-[#0a0a0a] to-indigo-950/20" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-violet-600/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-indigo-600/5 blur-[100px] pointer-events-none" />
      </div>

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-xs font-medium tracking-wider uppercase mb-8 animate-fade-in-up">
          <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
          Now Publishing Issue #042
        </div>

        <h1 className="font-sora font-bold text-5xl sm:text-6xl lg:text-7xl leading-[1.08] tracking-tight text-white mb-6 animate-fade-in-up animation-delay-100">
          Chain
          <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
            Pulse
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-gray-400 mb-3 animate-fade-in-up animation-delay-200 font-medium">
          Professional Research For Crypto Natives &amp; Institutions
        </p>
        <p className="text-sm text-gray-600 mb-12 animate-fade-in-up animation-delay-200 max-w-xl mx-auto">
          In-depth articles, weekly issues, and comprehensive reports on the
          protocols, trends, and macro forces shaping digital assets.
        </p>

        {/* Search Bar */}
        <div className="relative max-w-xl mx-auto animate-fade-in-up animation-delay-300">
          <div className="flex items-center bg-[#111111] border border-white/10 rounded-xl overflow-hidden focus-within:border-violet-500/50 transition-colors shadow-xl shadow-black/40">
            <svg
              className="ml-4 w-5 h-5 text-gray-500 shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <circle cx="11" cy="11" r="7" />
              <path strokeLinecap="round" d="M16.5 16.5l4 4" />
            </svg>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles, reports, topics..."
              className="flex-1 px-4 py-4 bg-transparent text-white placeholder-gray-600 text-sm outline-none"
            />
            <button className="m-1.5 px-5 py-2.5 bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium rounded-lg transition-colors shrink-0">
              Search
            </button>
          </div>
          <p className="mt-3 text-xs text-gray-600">
            Try: &quot;Bitcoin macro&quot; · &quot;DeFi yield&quot; · &quot;Layer 2&quot; · &quot;Regulation&quot;
          </p>
        </div>

        {/* Stats */}
        <div className="mt-16 flex flex-wrap justify-center gap-8 sm:gap-16 animate-fade-in-up animation-delay-400">
          {[
            { value: "400+", label: "Articles Published" },
            { value: "42", label: "Weekly Issues" },
            { value: "20+", label: "Research Reports" },
            { value: "12K+", label: "Subscribers" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-sora text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-xs text-gray-500 mt-1 tracking-wide">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0a0a] to-transparent pointer-events-none" />
    </section>
  );
}
