"use client";

import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <section id="about" className="py-24 bg-[#0d0d0d] relative overflow-hidden">
      {/* BG Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-violet-600/5 blur-[100px] pointer-events-none" />

      <div className="relative max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-xs font-medium tracking-wider uppercase mb-6">
          Newsletter
        </div>

        <h2 className="font-sora text-3xl sm:text-4xl font-bold text-white mb-4 leading-tight">
          Stay ahead of the market
        </h2>
        <p className="text-gray-400 text-base mb-10 leading-relaxed">
          Get weekly insights, research summaries, and curated analysis delivered
          directly to your inbox. Join 12,000+ crypto professionals.
        </p>

        {submitted ? (
          <div className="flex flex-col items-center gap-3 py-6">
            <div className="w-12 h-12 rounded-full bg-violet-500/20 flex items-center justify-center mb-2">
              <svg className="w-6 h-6 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="text-white font-semibold font-sora">You&apos;re subscribed!</p>
            <p className="text-gray-500 text-sm">
              Welcome to ChainPulse. Check your inbox for a confirmation email.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="flex-1 px-4 py-3.5 bg-[#111111] border border-white/10 rounded-xl text-white placeholder-gray-600 text-sm outline-none focus:border-violet-500/50 transition-colors"
            />
            <button
              type="submit"
              className="px-6 py-3.5 bg-violet-600 hover:bg-violet-500 text-white font-medium text-sm rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              Subscribe Free
            </button>
          </form>
        )}

        <p className="mt-4 text-xs text-gray-600">
          No spam. Unsubscribe anytime. Read by analysts at top crypto funds.
        </p>

        {/* Social proof avatars */}
        <div className="mt-8 flex items-center justify-center gap-3">
          <div className="flex">
            {["11", "5", "15", "9", "3"].map((id) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={id}
                src={`https://i.pravatar.cc/32?img=${id}`}
                alt="subscriber"
                className="w-7 h-7 rounded-full ring-2 ring-[#0d0d0d]"
                style={{ marginLeft: id === "11" ? "0" : "-8px" }}
              />
            ))}
          </div>
          <p className="text-xs text-gray-500">
            <span className="text-white font-medium">12,000+</span> subscribers
          </p>
        </div>
      </div>
    </section>
  );
}
