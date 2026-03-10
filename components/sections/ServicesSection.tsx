"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import {
  GraduationCap,
  Briefcase,
  Home,
  Plane,
  ClipboardList,
  Users,
} from "lucide-react";
import { VISA_SERVICES } from "@/lib/data";

const ICONS: Record<string, React.ElementType> = {
  GraduationCap,
  Briefcase,
  Home,
  Plane,
  ClipboardList,
  Users,
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-20 lg:py-28 bg-white" id="services">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          ref={ref}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block text-blue-600 font-semibold text-sm uppercase tracking-widest mb-4">
            What We Offer
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-5"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Enabling Your Immigration{" "}
            <span className="text-blue-600">Successfully</span>
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed">
            From student visas to work permits and family reunions — we provide
            comprehensive immigration solutions tailored to your unique journey.
          </p>
        </motion.div>

        {/* Services grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {VISA_SERVICES.map((service) => {
            const Icon = ICONS[service.icon];
            return (
              <motion.article
                key={service.id}
                variants={cardVariants}
                className="group relative bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-blue-900/10 hover:-translate-y-1 transition-all duration-300"
              >
                {/* Icon */}
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110"
                  style={{ backgroundColor: service.accent + "20" }}
                >
                  {Icon && (
                    <Icon
                      size={24}
                      style={{ color: service.accent }}
                    />
                  )}
                </div>

                {/* Content */}
                <h3
                  className="text-xl font-bold text-slate-900 mb-3"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {service.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-5">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-1.5 mb-6">
                  {service.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2 text-xs text-slate-600"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: service.accent }}
                      />
                      {f}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link
                  href={service.href}
                  className="text-sm font-semibold transition-colors"
                  style={{ color: service.accent }}
                >
                  Learn More →
                </Link>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-14"
        >
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl shadow-lg shadow-blue-600/25 transition-all hover:scale-105"
          >
            Get Expert Guidance — It&apos;s Free
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
