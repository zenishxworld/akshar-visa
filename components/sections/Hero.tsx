"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Star, CheckCircle2 } from "lucide-react";

const HERO_FEATURES = [
  "14+ Years of Experience",
  "98% Client Satisfaction",
  "5,000+ Visas Processed",
];

const STATS = [
  { value: "14+", label: "Years", bg: "from-blue-600/30 to-blue-800/30", border: "border-blue-500/30" },
  { value: "5K+", label: "Visas", bg: "from-green-600/30 to-green-800/30", border: "border-green-500/30" },
  { value: "98%", label: "Success", bg: "from-purple-600/30 to-purple-800/30", border: "border-purple-500/30" },
  { value: "3", label: "Offices", bg: "from-yellow-600/20 to-orange-600/20", border: "border-yellow-500/30" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden" aria-label="Hero">
      {/* Background gradient */}
      <div
        className="absolute inset-0 z-0"
        aria-hidden="true"
        style={{
          background:
            "linear-gradient(135deg, #0f172a 0%, #1e3a8a 55%, #1d4ed8 100%)",
        }}
      />

      {/* Decorative circles */}
      <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] rounded-full bg-indigo-500/10 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-white/5" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full border border-white/5" />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 py-28 sm:py-32 lg:py-0 w-full">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center min-h-screen">
          {/* Left content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 text-sm text-blue-100 mb-6 sm:mb-8"
            >
              <Star size={13} className="text-yellow-400 fill-yellow-400" aria-hidden="true" />
              Trusted by 5,000+ Clients Across India Since 2007
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-5 sm:mb-6"
              style={{ fontFamily: "'Brockman', 'Plus Jakarta Sans', sans-serif" }}
            >
              Your Gateway to{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">
                Global Opportunities
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-base sm:text-lg text-blue-100/80 leading-relaxed mb-6 sm:mb-8 max-w-xl"
            >
              India&apos;s most trusted immigration consultants. Expert guidance
              for studying, working, and settling in Germany, Canada, UK,
              Australia, and beyond.
            </motion.p>

            {/* Feature list */}
            <motion.ul
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="space-y-2 mb-8 sm:mb-10"
            >
              {HERO_FEATURES.map((f) => (
                <li key={f} className="flex items-center gap-2 text-blue-100">
                  <CheckCircle2 size={16} className="text-green-400 shrink-0" aria-hidden="true" />
                  <span className="text-sm">{f}</span>
                </li>
              ))}
            </motion.ul>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4"
            >
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-bold rounded-2xl shadow-xl shadow-yellow-400/30 transition-all hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400 text-sm sm:text-base"
              >
                Book Free Consultation
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-2xl border border-white/20 backdrop-blur-sm transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white text-sm sm:text-base"
              >
                Explore Services
              </Link>
            </motion.div>

            {/* Mobile-only stats pills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="flex lg:hidden flex-wrap gap-2 mt-8"
            >
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className={`flex items-center gap-2 bg-gradient-to-br ${stat.bg} border ${stat.border} backdrop-blur-sm rounded-xl px-4 py-2`}
                >
                  <span className="text-lg font-extrabold text-white" style={{ fontFamily: "'Brockman', sans-serif" }}>
                    {stat.value}
                  </span>
                  <span className="text-xs text-blue-200">{stat.label}</span>
                </div>
              ))}
              {/* Flags row on mobile */}
              <div className="w-full flex flex-wrap gap-2 mt-1">
                {["🇩🇪", "🇨🇦", "🇬🇧", "🇦🇺", "🇺🇸", "🇳🇱", "🇫🇷", "🇫🇮"].map((flag, i) => (
                  <span key={i} className="text-xl hover:scale-125 transition-transform cursor-default">
                    {flag}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: Stats cards — desktop only */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="hidden lg:grid grid-cols-2 gap-5"
          >
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                className={`rounded-2xl p-6 bg-gradient-to-br ${stat.bg} border ${stat.border} backdrop-blur-sm`}
              >
                <span
                  className="block text-4xl font-extrabold text-white mb-1"
                  style={{ fontFamily: "'Brockman', 'Plus Jakarta Sans', sans-serif" }}
                >
                  {stat.value}
                </span>
                <span className="text-sm text-blue-200">{stat.label}</span>
              </motion.div>
            ))}

            {/* Country flags strip */}
            <div className="col-span-2 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm p-5">
              <p className="text-xs text-blue-200 mb-3 uppercase tracking-widest">
                Countries We Serve
              </p>
              <div className="flex flex-wrap gap-2">
                {["🇩🇪", "🇨🇦", "🇬🇧", "🇦🇺", "🇺🇸", "🇳🇱", "🇫🇷", "🇫🇮"].map(
                  (flag, i) => (
                    <span
                      key={i}
                      className="text-2xl hover:scale-125 transition-transform cursor-default"
                    >
                      {flag}
                    </span>
                  )
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path
            d="M0 80L60 68C120 56 240 32 360 21.3C480 10.7 600 13.3 720 24C840 34.7 960 53.3 1080 58.7C1200 64 1320 56 1380 52L1440 48V80H1380C1320 80 1200 80 1080 80C960 80 840 80 720 80C600 80 480 80 360 80C240 80 120 80 60 80H0Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
  
}

