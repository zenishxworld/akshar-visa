"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  MessageCircle,
  ClipboardCheck,
  FileText,
  Send,
  CheckCircle,
} from "lucide-react";
import { PROCESS_STEPS } from "@/lib/data";

const ICONS: Record<string, React.ElementType> = {
  MessageCircle,
  ClipboardCheck,
  FileText,
  Send,
  CheckCircle,
};

export default function ProcessSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      className="py-20 lg:py-28 relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)",
      }}
    >
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block text-blue-300 font-semibold text-sm uppercase tracking-widest mb-4">
            How It Works
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-5"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Your Journey, Our{" "}
            <span className="text-yellow-400">5-Step Process</span>
          </h2>
          <p className="text-blue-200 text-lg leading-relaxed">
            We&apos;ve refined our process over 14+ years to make your visa
            application as smooth and stress-free as possible.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line — hidden on mobile */}
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-blue-500/40 to-transparent mx-32" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {PROCESS_STEPS.map((step, i) => {
              const Icon = ICONS[step.icon];
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                  className="flex flex-col items-center text-center group"
                >
                  {/* Icon circle */}
                  <div className="relative mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-blue-600/30 border border-blue-500/40 flex items-center justify-center group-hover:bg-blue-600/50 transition-colors backdrop-blur-sm">
                      {Icon && <Icon size={26} className="text-yellow-400" />}
                    </div>
                    <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-yellow-400 text-slate-900 text-xs font-extrabold flex items-center justify-center">
                      {step.step}
                    </span>
                  </div>

                  <h3
                    className="text-white font-bold text-lg mb-2"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-blue-200/80 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
