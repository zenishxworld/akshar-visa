import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, ArrowRight, PenTool } from "lucide-react";

export const metadata: Metadata = {
  title: "TOEFL Coaching — Excel in Academic English",
  description:
    "Expert TOEFL iBT coaching in Vadodara, Anand, and Ahmedabad. Structured preparation for Reading, Listening, Speaking, and Writing sections for university admissions worldwide.",
};

const sections = [
  { name: "Reading", icon: "📖", desc: "3–4 academic passages with 10 questions each. Strategies for inference, vocabulary, and factual detail questions." },
  { name: "Listening", icon: "🎧", desc: "2–3 lectures and 2–3 conversations. Note-taking strategies, gist and detail comprehension, and attitude questions." },
  { name: "Speaking", icon: "🎤", desc: "4 tasks including independent and integrated tasks. Template-based responses, fluency, and pronunciation coaching." },
  { name: "Writing", icon: "✍️", desc: "Integrated and independent essay coaching. Argument development, academic vocabulary, and grammar accuracy." },
];

const features = [
  "Experienced TOEFL-certified trainers",
  "Official ETS practice material included",
  "Full-length mock tests with section-wise scoring",
  "Personalised feedback on speaking recordings",
  "Essay writing templates and model answers",
  "Note-taking techniques for listening tasks",
  "Vocabulary building for academic English",
  "Online and offline batch options",
];

const universities = [
  "USA Universities (Ivy League + State)",
  "Canadian Universities",
  "UK Graduate Programmes",
  "Australian Universities",
  "European Institutions (English-taught)",
  "Graduate School Admissions worldwide",
];

export default function TOEFLCoachingPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-40 pb-24 overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #0f172a 0%, #312e81 55%, #3730a3 100%)",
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
          <span className="inline-block text-indigo-300 font-semibold text-sm uppercase tracking-widest mb-5">
            Language Coaching
          </span>
          <div className="w-16 h-16 rounded-2xl bg-indigo-500/30 flex items-center justify-center mx-auto mb-6">
            <PenTool size={32} className="text-indigo-300" />
          </div>
          <h1
            className="text-4xl sm:text-5xl font-extrabold mb-6"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            TOEFL iBT Coaching —{" "}
            <span className="text-yellow-400">Excel in Academic English</span>
          </h1>
          <p className="text-indigo-100 text-xl max-w-2xl mx-auto mb-10">
            The TOEFL iBT demonstrates your ability to communicate effectively
            in academic English. Our structured coaching programme ensures you
            achieve your target score for top university admissions.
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

      {/* Sections */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2
              className="text-3xl font-extrabold text-slate-900 mb-4"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              All 4 TOEFL Sections Covered
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {sections.map((s) => (
              <div key={s.name} className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6">
                <span className="text-3xl mb-4 block">{s.icon}</span>
                <h3 className="font-bold text-slate-900 mb-2">{s.name}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12">
          <div>
            <h2
              className="text-2xl font-extrabold text-slate-900 mb-6"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Why Our TOEFL Coaching?
            </h2>
            <div className="space-y-3">
              {features.map((f) => (
                <div key={f} className="flex items-start gap-3">
                  <CheckCircle size={18} className="text-indigo-500 mt-0.5 shrink-0" />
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
              Widely Accepted For
            </h2>
            <div className="space-y-3">
              {universities.map((u) => (
                <div key={u} className="flex items-start gap-3 bg-white rounded-xl border border-slate-100 p-4">
                  <CheckCircle size={18} className="text-green-500 mt-0.5 shrink-0" />
                  <span className="text-slate-600 text-sm">{u}</span>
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
            Start Your TOEFL Preparation Today
          </h2>
          <p className="text-blue-100 mb-8">
            Our expert trainers will help you achieve the score needed for your dream university.
          </p>
          <Link
            href="/contact"
            className="px-8 py-4 bg-yellow-400 text-slate-900 rounded-2xl font-bold hover:bg-yellow-300 transition-colors inline-flex items-center gap-2"
          >
            Enrol in TOEFL Coaching <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
