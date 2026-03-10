import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, ArrowRight, Monitor } from "lucide-react";

export const metadata: Metadata = {
  title: "PTE Coaching — Score High in PTE Academic",
  description:
    "Expert PTE Academic coaching in Vadodara, Anand, and Ahmedabad. Computer-based English test preparation for study, work, and immigration to Australia, UK, Canada, and New Zealand.",
};

const sections = [
  { name: "Speaking & Writing", icon: "🎙️", desc: "Read aloud, repeat sentences, describe images, re-tell lecture, answer short questions, summarise written text, and write essay." },
  { name: "Reading", icon: "📖", desc: "Multiple-choice, re-order paragraphs, fill in the blanks techniques to maximise accuracy and speed." },
  { name: "Listening", icon: "🎧", desc: "Summarise spoken text, multiple choice, fill in blanks, highlight summary, and write-from-dictation strategies." },
];

const features = [
  "AI-based PTE practice platform access",
  "Up-to-date question banks and templates",
  "Proven strategies for Write from Dictation (WFD)",
  "Read Aloud and Repeat Sentence scoring tips",
  "Mock tests scored exactly like real PTE",
  "Score booster techniques for 65+ and 79+",
  "Flexible batch timings: morning, evening, weekend",
  "Online and offline classes available",
];

const advantages = [
  "Results within 48 hours of the test",
  "Accepted for Australia, UK, NZ, and Canada visas",
  "Scored by AI — no human bias or variation",
  "Test available year-round at multiple centres",
  "One score valid for multiple purposes",
];

export default function PTECoachingPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-40 pb-24 overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #0f172a 0%, #1e3a8a 55%, #2563eb 100%)",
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
            <Monitor size={32} className="text-blue-300" />
          </div>
          <h1
            className="text-4xl sm:text-5xl font-extrabold mb-6"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            PTE Academic Coaching —{" "}
            <span className="text-yellow-400">Score Higher, Faster</span>
          </h1>
          <p className="text-blue-100 text-xl max-w-2xl mx-auto mb-10">
            PTE Academic offers fast results and is accepted for immigration,
            study, and work across Australia, UK, New Zealand, and Canada.
            Our coaching maximises your score efficiently.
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
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2
              className="text-3xl font-extrabold text-slate-900 mb-4"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              PTE Test Sections We Cover
            </h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {sections.map((s) => (
              <div key={s.name} className="bg-blue-50 border border-blue-100 rounded-2xl p-6">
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
              Why Choose Our PTE Coaching?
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
              Why PTE Academic?
            </h2>
            <div className="space-y-3">
              {advantages.map((a) => (
                <div key={a} className="flex items-start gap-3 bg-white rounded-xl border border-slate-100 p-4">
                  <CheckCircle size={18} className="text-green-500 mt-0.5 shrink-0" />
                  <span className="text-slate-600 text-sm">{a}</span>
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
            Ready to Score 65+ or 79+ in PTE?
          </h2>
          <p className="text-blue-100 mb-8">
            Join our next PTE batch and accelerate your visa or study application.
          </p>
          <Link
            href="/contact"
            className="px-8 py-4 bg-yellow-400 text-slate-900 rounded-2xl font-bold hover:bg-yellow-300 transition-colors inline-flex items-center gap-2"
          >
            Enrol in PTE Coaching <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
