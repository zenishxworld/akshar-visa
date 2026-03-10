import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, ArrowRight, BookOpen } from "lucide-react";

export const metadata: Metadata = {
  title: "IELTS Coaching — Maximise Your Band Score",
  description:
    "Expert IELTS coaching in Vadodara, Anand, and Ahmedabad. Comprehensive preparation for all four bands — Listening, Reading, Writing, and Speaking.",
};

const bandInfo = [
  { band: "Listening", icon: "🎧", desc: "Real-exam audio practice with timed tests and strategies for spelling, grammar, and note-taking." },
  { band: "Reading", icon: "📖", desc: "Speed reading techniques, skimming & scanning drills, and extensive passage practice from past papers." },
  { band: "Writing", icon: "✍️", desc: "Task 1 (graphs, maps, processes) and Task 2 (essays) coaching with model answers and individual feedback." },
  { band: "Speaking", icon: "🎤", desc: "1-on-1 mock interview sessions with certified trainers. Fluency, vocabulary, pronunciation and coherence drills." },
];

const features = [
  "Certified and experienced IELTS trainers",
  "Small batch sizes for individual attention",
  "Access to 500+ practice questions and mock tests",
  "Weekly full-length mock exams under real conditions",
  "Detailed score analysis and personalised feedback",
  "Flexible batch timings (morning / evening / weekend)",
  "Online and offline classes available",
  "Free study material and resource library",
];

const targets = [
  { purpose: "Study Abroad", score: "6.0 – 7.5 overall" },
  { purpose: "Canada Immigration", score: "6.0 – 7.0 per band" },
  { purpose: "UK Student Visa", score: "5.5 – 7.0 overall" },
  { purpose: "Australia PR", score: "6.0 – 7.0 overall" },
  { purpose: "Germany (Block Course)", score: "5.5 – 6.5 overall" },
  { purpose: "Employment Abroad", score: "As per employer requirement" },
];

export default function IELTSCoachingPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-40 pb-24 overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #0f172a 0%, #1e3a8a 55%, #1d4ed8 100%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="relative max-w-4xl mx-auto px-6 text-center text-white">
          <span className="inline-block text-blue-300 font-semibold text-sm uppercase tracking-widest mb-5">
            Language Coaching
          </span>
          <div className="w-16 h-16 rounded-2xl bg-blue-500/30 flex items-center justify-center mx-auto mb-6">
            <BookOpen size={32} className="text-blue-300" />
          </div>
          <h1
            className="text-4xl sm:text-5xl font-extrabold mb-6"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            IELTS Coaching —{" "}
            <span className="text-yellow-400">Maximise Your Band Score</span>
          </h1>
          <p className="text-blue-100 text-xl max-w-2xl mx-auto mb-10">
            The world&apos;s most popular English language test for immigration,
            education, and work. Our expert-led coaching gives you the tools
            to achieve your target band score.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/contact"
              className="px-8 py-4 bg-yellow-400 text-slate-900 rounded-2xl font-bold hover:bg-yellow-300 transition-colors"
            >
              Enrol Now
            </Link>
            <a
              href="tel:+918799142717"
              className="px-8 py-4 border-2 border-white/30 text-white rounded-2xl font-semibold hover:bg-white/10 transition-colors"
            >
              Call Us for Schedule
            </a>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none">
            <path
              d="M0 60L1440 60L1440 0C1200 40 800 55 400 30C200 15 60 5 0 10V60Z"
              fill="white"
            />
          </svg>
        </div>
      </section>

      {/* 4 Bands */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2
              className="text-3xl font-extrabold text-slate-900 mb-4"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              All 4 Test Sections Covered
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bandInfo.map((b) => (
              <div key={b.band} className="bg-blue-50 border border-blue-100 rounded-2xl p-6">
                <span className="text-3xl mb-4 block">{b.icon}</span>
                <h3 className="font-bold text-slate-900 mb-2">{b.band}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features + Score Targets */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12">
          <div>
            <h2
              className="text-2xl font-extrabold text-slate-900 mb-6"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Why Choose Our IELTS Coaching?
            </h2>
            <div className="space-y-3">
              {features.map((f) => (
                <div key={f} className="flex items-start gap-3">
                  <CheckCircle size={18} className="text-blue-500 mt-0.5 shrink-0" />
                  <span className="text-slate-600 text-sm">{f}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2
              className="text-2xl font-extrabold text-slate-900 mb-6"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              IELTS Score Targets by Purpose
            </h2>
            <div className="space-y-3">
              {targets.map((t) => (
                <div
                  key={t.purpose}
                  className="flex items-center justify-between bg-white rounded-xl border border-slate-100 px-5 py-4"
                >
                  <span className="text-slate-700 font-medium text-sm">{t.purpose}</span>
                  <span className="text-blue-600 font-bold text-sm">{t.score}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20"
        style={{
          background: "linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 50%, #7c3aed 100%)",
        }}
      >
        <div className="max-w-3xl mx-auto px-6 text-center text-white">
          <h2
            className="text-3xl font-extrabold mb-4"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Ready to Achieve Your Target Band Score?
          </h2>
          <p className="text-blue-100 mb-8">
            Join hundreds of students who achieved their goals with Akshar&apos;s IELTS coaching programme.
          </p>
          <Link
            href="/contact"
            className="px-8 py-4 bg-yellow-400 text-slate-900 rounded-2xl font-bold hover:bg-yellow-300 transition-colors inline-flex items-center gap-2"
          >
            Enrol in IELTS Coaching <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
