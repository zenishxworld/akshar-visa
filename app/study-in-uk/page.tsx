import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Study in UK — Student Visa & University Admissions",
  description:
    "Expert guidance for studying in the UK. Student visa support, university admissions, and pre-departure preparation for Indian students. Akshar Visa Immigration.",
  openGraph: {
    title: "Study in the UK | Akshar Visa Immigration",
    description: "Student visa and admissions guidance for top UK universities.",
  },
};

const BENEFITS = [
  "World's top-ranked universities (Oxford, Cambridge, Imperial)",
  "Shorter degree durations (3-year Bachelor's, 1-year Master's)",
  "Graduate Route visa — 2 years post-study work rights",
  "Part-time work allowed (20 hrs/week during term)",
  "Globally recognised qualifications",
  "Rich cultural diversity and student life",
  "Strong Indian diaspora community",
  "English-language instruction",
];

export default function StudyInUKPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-40 pb-24 overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #0f172a 0%, #4c1d95 40%, #7c3aed 100%)",
        }}
      >
        <div className="absolute top-10 right-10 text-9xl opacity-10 select-none">🇬🇧</div>
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="relative max-w-4xl mx-auto px-6 text-white">
          <span className="inline-block text-purple-300 font-semibold text-sm uppercase tracking-widest mb-5">
            Study Abroad
          </span>
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Study in Recognised{" "}
            <span className="text-yellow-400">Universities in the UK</span>
          </h1>
          <p className="text-purple-100 text-xl leading-relaxed max-w-3xl mb-8">
            The UK has long been acknowledged as one of the best study-abroad
            destinations. With its world-class universities, rich cultural
            heritage, and vibrant student life, the UK offers an exceptional
            academic experience.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-bold rounded-2xl shadow-xl transition-all hover:scale-105"
          >
            Get Expert Guidance <ArrowRight size={18} />
          </Link>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none">
            <path d="M0 60L1440 60L1440 0C1200 40 800 55 400 30C200 15 60 5 0 10V60Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2
                className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-6"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Why the UK Remains a Top Study Destination
              </h2>
              <p className="text-slate-600 leading-relaxed mb-8">
                Home to four of the world&apos;s top 10 universities, the UK
                offers an education system with unparalleled prestige. The
                newer Graduate Route visa now allows international students to
                remain and work in the UK for two years after graduation —
                making it more attractive than ever.
              </p>
              <div className="grid sm:grid-cols-2 gap-3">
                {BENEFITS.map((b) => (
                  <div key={b} className="flex items-start gap-2.5">
                    <CheckCircle2 size={16} className="text-purple-500 shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-600">{b}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Key facts */}
            <div className="grid grid-cols-2 gap-5">
              {[
                { value: "4", label: "Top 10 World Universities", color: "from-purple-600 to-purple-800" },
                { value: "2 yrs", label: "Post-Study Work Visa", color: "from-blue-600 to-blue-800" },
                { value: "1 yr", label: "Master's Programme Duration", color: "from-green-600 to-green-800" },
                { value: "20 hrs", label: "Weekly Part-Time Work Rights", color: "from-orange-500 to-orange-700" },
              ].map((fact) => (
                <div
                  key={fact.label}
                  className={`rounded-2xl p-6 text-white bg-gradient-to-br ${fact.color}`}
                >
                  <div
                    className="text-3xl font-extrabold mb-1"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    {fact.value}
                  </div>
                  <p className="text-sm opacity-90">{fact.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Visa requirements */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2
              className="text-3xl sm:text-4xl font-extrabold text-slate-900"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              UK Student Visa Requirements
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { title: "CAS Number", desc: "Confirmation of Acceptance for Studies from your UK institution" },
              { title: "English Proficiency", desc: "IELTS Academic (typically 6.0–6.5 overall)" },
              { title: "Financial Proof", desc: "Evidence of sufficient funds for tuition and living expenses" },
              { title: "Valid Passport", desc: "Passport valid beyond your planned stay in the UK" },
              { title: "ATAS Certificate", desc: "Required for certain science and engineering subjects" },
              { title: "Unconditional Offer", desc: "Written confirmation of your place from the institution" },
            ].map((req) => (
              <div
                key={req.title}
                className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm"
              >
                <h3
                  className="font-bold text-slate-900 mb-2"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {req.title}
                </h3>
                <p className="text-slate-500 text-sm">{req.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20 text-white text-center"
        style={{ background: "linear-gradient(135deg, #4c1d95 0%, #7c3aed 100%)" }}
      >
        <div className="max-w-3xl mx-auto px-6">
          <h2
            className="text-3xl sm:text-4xl font-extrabold mb-5"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Your UK Education Journey Starts Here
          </h2>
          <p className="text-purple-100 mb-8">
            From IELTS coaching to CAS and visa application — our expert team
            handles every step.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-purple-700 font-bold rounded-2xl hover:bg-purple-50 transition-all hover:scale-105"
          >
            Book Free Consultation <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
