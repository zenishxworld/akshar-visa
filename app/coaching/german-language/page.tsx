import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, ArrowRight, Languages } from "lucide-react";

export const metadata: Metadata = {
  title: "German Language Coaching — A1 to C2 Levels",
  description:
    "Certified German language courses from A1 to C2 in Vadodara, Anand, and Ahmedabad. Essential for Ausbildung, medical PG, and work visa in Germany.",
};

const levels = [
  { level: "A1", label: "Beginner", desc: "Introduce yourself, understand simple phrases, and handle routine interactions.", color: "bg-green-50 border-green-200 text-green-700" },
  { level: "A2", label: "Elementary", desc: "Communicate in simple, routine tasks on familiar topics.", color: "bg-green-50 border-green-200 text-green-700" },
  { level: "B1", label: "Intermediate", desc: "Handle everyday situations while travelling and describe experiences.", color: "bg-blue-50 border-blue-200 text-blue-700" },
  { level: "B2", label: "Upper Intermediate", desc: "Understand complex texts and interact with native speakers fluently.", color: "bg-blue-50 border-blue-200 text-blue-700" },
  { level: "C1", label: "Advanced", desc: "Express yourself spontaneously and fluently for academic and professional purposes.", color: "bg-purple-50 border-purple-200 text-purple-700" },
  { level: "C2", label: "Mastery", desc: "Understand virtually everything heard or read with near-native proficiency.", color: "bg-purple-50 border-purple-200 text-purple-700" },
];

const features = [
  "Goethe-Institut aligned curriculum",
  "Certified and native-level German trainers",
  "Interactive conversation practice",
  "Grammar, vocabulary, reading, writing, speaking",
  "Exam preparation for TestDaF, DSH, Goethe Zertifikat",
  "Fachsprachenprüfung (FSP) for medical professionals",
  "Small batch sizes for maximum interaction",
  "Morning, evening, and weekend batches available",
];

const useCases = [
  { title: "Ausbildung Visa", requirement: "B1 / B2 Level", icon: "⚙️" },
  { title: "Work Visa (Germany)", requirement: "B1 Level minimum", icon: "💼" },
  { title: "Medical PG (Germany)", requirement: "B2 / C1 + FSP", icon: "🏥" },
  { title: "Study in Germany", requirement: "B2 / C1 for German-taught", icon: "🎓" },
  { title: "Goethe Zertifikat", requirement: "A1 – C2 certification", icon: "📜" },
  { title: "Immigration / PR", requirement: "B1 integration test", icon: "🏡" },
];

export default function GermanLanguagePage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-40 pb-24 overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #0f172a 0%, #14532d 55%, #166534 100%)",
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
          <span className="inline-block text-green-300 font-semibold text-sm uppercase tracking-widest mb-5">
            🇩🇪 Language Coaching
          </span>
          <div className="w-16 h-16 rounded-2xl bg-green-500/30 flex items-center justify-center mx-auto mb-6">
            <Languages size={32} className="text-green-300" />
          </div>
          <h1
            className="text-4xl sm:text-5xl font-extrabold mb-6"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            German Language Coaching —{" "}
            <span className="text-yellow-400">A1 to C2</span>
          </h1>
          <p className="text-green-100 text-xl max-w-2xl mx-auto mb-10">
            German language proficiency is the key to unlocking Ausbildung,
            work visas, medical PG, and immigration to Germany. Our structured
            courses take you from beginner to mastery.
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
              Call for Schedule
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

      {/* CEFR Levels */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2
              className="text-3xl font-extrabold text-slate-900 mb-4"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              CEFR Language Levels — A1 to C2
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              All levels aligned with the Common European Framework of Reference for Languages.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {levels.map((l) => (
              <div key={l.level} className={`rounded-2xl border p-6 ${l.color}`}>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-3xl font-extrabold">{l.level}</span>
                  <span className="font-bold text-slate-700">{l.label}</span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{l.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2
              className="text-3xl font-extrabold text-slate-900 mb-4"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              German Language Required For
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {useCases.map((u) => (
              <div key={u.title} className="bg-white rounded-2xl border border-slate-100 p-5 hover:shadow-md transition-shadow">
                <span className="text-3xl mb-3 block">{u.icon}</span>
                <h3 className="font-bold text-slate-800 mb-1">{u.title}</h3>
                <p className="text-sm text-green-600 font-semibold">{u.requirement}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <h2
            className="text-2xl font-extrabold text-slate-900 mb-8 text-center"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Why Our German Language Programme?
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {features.map((f) => (
              <div key={f} className="flex items-start gap-3 bg-slate-50 rounded-xl border border-slate-100 p-4">
                <CheckCircle size={18} className="text-green-500 mt-0.5 shrink-0" />
                <span className="text-slate-600 text-sm">{f}</span>
              </div>
            ))}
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
            Start Learning German Today
          </h2>
          <p className="text-blue-100 mb-8">
            Whether you&apos;re an absolute beginner or aiming for C1 certification,
            our certified trainers will guide your journey.
          </p>
          <Link
            href="/contact"
            className="px-8 py-4 bg-yellow-400 text-slate-900 rounded-2xl font-bold hover:bg-yellow-300 transition-colors inline-flex items-center gap-2"
          >
            Enrol in German Language Coaching <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
