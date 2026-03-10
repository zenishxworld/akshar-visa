import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, ArrowRight, Star, Euro } from "lucide-react";

export const metadata: Metadata = {
  title: "Ausbildung in Germany — Earn While You Learn",
  description:
    "Pursue vocational training in Germany through the renowned Ausbildung dual-study system. Earn a monthly salary, gain practical skills, and build a career in Germany.",
  openGraph: {
    title: "Ausbildung in Germany — Akshar Visa Immigration",
    description:
      "Germany's dual-study vocational training system — combine classroom learning with paid workplace training and build a successful career abroad.",
  },
};

const highlights = [
  {
    title: "Monthly Salary",
    value: "€600 – €1,200",
    description: "Trainees receive a monthly stipend throughout the training period, covering living expenses.",
    color: "bg-yellow-50 border-yellow-200",
    iconColor: "text-yellow-600",
  },
  {
    title: "Duration",
    value: "2 – 3.5 Years",
    description: "Structured programme combining theoretical schooling and practical workplace experience.",
    color: "bg-blue-50 border-blue-200",
    iconColor: "text-blue-600",
  },
  {
    title: "German Requirement",
    value: "B1 / B2 Level",
    description: "A solid grasp of German is essential. We provide full language coaching support.",
    color: "bg-green-50 border-green-200",
    iconColor: "text-green-600",
  },
  {
    title: "PR Pathway",
    value: "After 2 Years",
    description: "Eligible for permanent residency after completing training and working for 2 years.",
    color: "bg-purple-50 border-purple-200",
    iconColor: "text-purple-600",
  },
];

const sectors = [
  { name: "Information Technology", icon: "💻" },
  { name: "Healthcare & Nursing", icon: "🏥" },
  { name: "Mechanical Engineering", icon: "⚙️" },
  { name: "Electrical Engineering", icon: "⚡" },
  { name: "Culinary & Hospitality", icon: "🍽️" },
  { name: "Banking & Finance", icon: "🏦" },
  { name: "Logistics & Transport", icon: "🚛" },
  { name: "Construction & Architecture", icon: "🏗️" },
  { name: "Agriculture & Environment", icon: "🌿" },
  { name: "Media & Communication", icon: "📡" },
  { name: "Retail & Commerce", icon: "🛍️" },
  { name: "Social Work", icon: "🤝" },
];

const process = [
  {
    step: "01",
    title: "Language Preparation",
    desc: "Achieve B1/B2 level German proficiency with our certified language coaching.",
  },
  {
    step: "02",
    title: "Profile Assessment",
    desc: "We evaluate your qualifications and match you with the right Ausbildung sector.",
  },
  {
    step: "03",
    title: "Employer Search",
    desc: "We assist in finding and applying to German employers offering Ausbildung positions.",
  },
  {
    step: "04",
    title: "Visa Application",
    desc: "We prepare and submit your vocational training visa with all required documents.",
  },
  {
    step: "05",
    title: "Pre-Departure",
    desc: "Guidance on accommodation, insurance, registration, and settling in Germany.",
  },
];

export default function AusbildungPage() {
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
            🇩🇪 Germany Vocational Training
          </span>
          <h1
            className="text-4xl sm:text-5xl font-extrabold mb-6 leading-tight"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Ausbildung in Germany —{" "}
            <span className="text-yellow-400">Earn While You Learn</span>
          </h1>
          <p className="text-green-100 text-xl max-w-2xl mx-auto mb-10">
            Germany&apos;s world-renowned dual-study system combines hands-on workplace
            training with structured classroom education — and pays you a monthly
            salary throughout.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/contact"
              className="px-8 py-4 bg-yellow-400 text-slate-900 rounded-2xl font-bold hover:bg-yellow-300 transition-colors"
            >
              Start Your Application
            </Link>
            <Link
              href="/coaching/german-language"
              className="px-8 py-4 border-2 border-white/30 text-white rounded-2xl font-semibold hover:bg-white/10 transition-colors"
            >
              German Language Coaching
            </Link>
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

      {/* Highlights */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2
              className="text-3xl font-extrabold text-slate-900 mb-4"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Why Choose Ausbildung?
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              A globally respected qualification with practical skills, a monthly
              income, and a direct route to German permanent residence.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((h) => (
              <div
                key={h.title}
                className={`rounded-2xl border p-6 ${h.color}`}
              >
                <Euro size={28} className={`mb-3 ${h.iconColor}`} />
                <p className={`text-2xl font-extrabold mb-1 ${h.iconColor}`}>
                  {h.value}
                </p>
                <p className="font-bold text-slate-800 mb-2">{h.title}</p>
                <p className="text-sm text-slate-600">{h.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sectors */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2
              className="text-3xl font-extrabold text-slate-900 mb-4"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Available Training Sectors
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              Over 325 recognised Ausbildung occupations across virtually every
              industry.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {sectors.map((s) => (
              <div
                key={s.name}
                className="bg-white rounded-2xl border border-slate-100 p-5 flex items-center gap-3 hover:shadow-md transition-shadow"
              >
                <span className="text-2xl">{s.icon}</span>
                <span className="font-semibold text-slate-700 text-sm">
                  {s.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2
              className="text-3xl font-extrabold text-slate-900 mb-4"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              How We Help You Get There
            </h2>
          </div>
          <div className="space-y-6">
            {process.map((p, i) => (
              <div
                key={p.step}
                className="flex gap-6 items-start"
              >
                <div className="w-14 h-14 rounded-2xl bg-green-600 flex items-center justify-center shrink-0 text-white font-extrabold text-lg">
                  {p.step}
                </div>
                <div className="pt-2">
                  <h3 className="font-bold text-slate-900 text-lg mb-1">
                    {p.title}
                  </h3>
                  <p className="text-slate-500 text-sm">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-white rounded-3xl border border-slate-100 p-10 shadow-sm">
            <h2
              className="text-2xl font-extrabold text-slate-900 mb-6"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Eligibility Criteria
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                "Minimum age: 18 years",
                "12th grade or equivalent qualification",
                "German language proficiency (B1/B2)",
                "Valid passport (minimum 3 years validity)",
                "Proof of financial stability",
                "Health insurance coverage",
                "Training contract from a German company",
                "No criminal record",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle
                    size={18}
                    className="text-green-500 mt-0.5 shrink-0"
                  />
                  <span className="text-slate-600 text-sm">{item}</span>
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
          background:
            "linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 50%, #7c3aed 100%)",
        }}
      >
        <div className="max-w-3xl mx-auto px-6 text-center text-white">
          <h2
            className="text-3xl font-extrabold mb-4"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Ready to Start Your Ausbildung Journey?
          </h2>
          <p className="text-blue-100 mb-8">
            Book a free consultation with our Germany specialists and take the
            first step toward a paid career in Germany.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/contact"
              className="px-8 py-4 bg-yellow-400 text-slate-900 rounded-2xl font-bold hover:bg-yellow-300 transition-colors inline-flex items-center gap-2"
            >
              Book Free Consultation <ArrowRight size={18} />
            </Link>
            <Link
              href="/coaching/german-language"
              className="px-8 py-4 border-2 border-white/30 text-white rounded-2xl font-semibold hover:bg-white/10 transition-colors"
            >
              German Language Classes
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
