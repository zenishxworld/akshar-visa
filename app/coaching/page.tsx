import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { COACHING_SERVICES } from "@/lib/data";
import {
  BookOpen,
  Monitor,
  PenTool,
  Languages,
  Calculator,
  BarChart2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Language Coaching — IELTS, PTE, TOEFL, German Language & More",
  description:
    "Expert language test coaching at Akshar Visa Immigration. IELTS, PTE, TOEFL, GRE, GMAT, and German language (A1–C2) coaching for visa and study abroad applications.",
  openGraph: {
    title: "Language & Test Coaching | Akshar Visa Immigration",
    description: "IELTS, PTE, TOEFL, German language coaching for visa applications.",
  },
};

const ICONS: Record<string, React.ElementType> = {
  BookOpen,
  Monitor,
  PenTool,
  Languages,
  Calculator,
  BarChart2,
};

export default function CoachingPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-40 pb-20 overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #0f172a 0%, #065f46 40%, #059669 100%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="relative max-w-4xl mx-auto px-6 text-center text-white">
          <span className="inline-block text-green-300 font-semibold text-sm uppercase tracking-widest mb-5">
            Test Prep & Language Training
          </span>
          <h1
            className="text-4xl sm:text-5xl font-extrabold mb-6"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Coaching That Gets{" "}
            <span className="text-yellow-400">Results</span>
          </h1>
          <p className="text-green-100 text-xl max-w-2xl mx-auto">
            Pass every language and aptitude test required for your visa
            application or admission — with confidence.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none">
            <path d="M0 60L1440 60L1440 0C1200 40 800 55 400 30C200 15 60 5 0 10V60Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Coaching cards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {COACHING_SERVICES.map((service) => {
              const Icon = ICONS[service.icon];
              return (
                <div
                  key={service.id}
                  className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-green-900/10 hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-2xl bg-green-100 flex items-center justify-center mb-6">
                    {Icon && <Icon size={24} className="text-green-600" />}
                  </div>
                  <h2
                    className="text-xl font-bold text-slate-900 mb-3"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    {service.title}
                  </h2>
                  <p className="text-slate-500 text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-green-600 hover:text-green-800 transition-colors"
                  >
                    Enrol Now <ArrowRight size={14} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20 text-white text-center"
        style={{ background: "linear-gradient(135deg, #065f46 0%, #059669 100%)" }}
      >
        <div className="max-w-3xl mx-auto px-6">
          <h2
            className="text-3xl sm:text-4xl font-extrabold mb-5"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Ready to Achieve Your Target Score?
          </h2>
          <p className="text-green-100 mb-8">
            Contact us to learn about batch timings, fees, and personalised
            coaching options.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-green-700 font-bold rounded-2xl hover:bg-green-50 transition-all hover:scale-105"
          >
            Enquire Now <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
