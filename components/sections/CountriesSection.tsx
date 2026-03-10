"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { COUNTRIES } from "@/lib/data";

export default function CountriesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const featured = COUNTRIES.filter((c) => c.featured);
  const others = COUNTRIES.filter((c) => !c.featured);

  return (
    <section className="py-20 lg:py-28 bg-slate-50" id="countries">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block text-blue-600 font-semibold text-sm uppercase tracking-widest mb-4">
            Destinations
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-5"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Countries We Serve
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed">
            Expert visa and immigration services for 11+ countries across
            Europe, North America, and beyond.
          </p>
        </motion.div>

        {/* Featured countries — large cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {featured.map((country, i) => (
            <motion.div
              key={country.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-blue-900/10 hover:-translate-y-1 transition-all duration-300"
            >
              {/* Flag banner */}
              <div className="bg-gradient-to-br from-blue-600 to-blue-800 h-24 flex items-center justify-center text-6xl">
                {country.flag}
              </div>
              <div className="p-6">
                <h3
                  className="text-lg font-bold text-slate-900 mb-2"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {country.name}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-4">
                  {country.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {country.visas.map((v) => (
                    <span
                      key={v}
                      className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-lg font-medium"
                    >
                      {v}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Other countries — smaller cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {others.map((country, i) => (
            <motion.div
              key={country.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.4 + i * 0.05 }}
              className="bg-white rounded-2xl p-4 text-center border border-slate-100 hover:border-blue-200 hover:shadow-md transition-all cursor-default"
            >
              <span className="text-3xl block mb-2">{country.flag}</span>
              <span className="text-xs font-semibold text-slate-700">
                {country.name}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl shadow-lg shadow-blue-600/25 transition-all hover:scale-105"
          >
            Check Your Eligibility — Free
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
