"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import CountUp from "react-countup";
import { useIntersectionObserver } from "@/lib/hooks";
import { STATS, WHY_CHOOSE_US } from "@/lib/data";
import {
  Award,
  UserCheck,
  Zap,
  Shield,
  IndianRupee,
  Headphones,
} from "lucide-react";

const ICONS: Record<string, React.ElementType> = {
  Award,
  UserCheck,
  Zap,
  Shield,
  IndianRupee,
  HeadphonesIcon: Headphones,
};

export default function WhyChooseUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const { ref: statsRef, isVisible: statsVisible } = useIntersectionObserver();

  return (
    <section className="py-20 lg:py-28 bg-white" id="why-us">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block text-blue-600 font-semibold text-sm uppercase tracking-widest mb-4">
            Why Choose Us
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-5"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Trusted by Thousands,{" "}
            <span className="text-blue-600">Delivered with Excellence</span>
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed">
            Choosing Akshar Visa means choosing expertise, reliability, and
            genuine care for your success.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {WHY_CHOOSE_US.map((item, i) => {
            const Icon = ICONS[item.icon];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex gap-5 p-6 rounded-3xl border border-slate-100 hover:border-blue-100 hover:shadow-md transition-all bg-slate-50 hover:bg-blue-50/30"
              >
                <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center shrink-0">
                  {Icon && <Icon size={22} className="text-blue-600" />}
                </div>
                <div>
                  <h3
                    className="font-bold text-slate-900 mb-1"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Stats strip */}
        <div
          ref={statsRef as React.RefObject<HTMLDivElement>}
          className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 rounded-3xl p-10 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center text-white"
        >
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={statsVisible ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div
                className="text-4xl lg:text-5xl font-extrabold mb-2"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                {statsVisible ? (
                  <>
                    <CountUp end={stat.value} duration={2.5} />
                    {stat.suffix}
                  </>
                ) : (
                  `0${stat.suffix}`
                )}
              </div>
              <p className="text-blue-200 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
