import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, GraduationCap } from "lucide-react";

export const metadata: Metadata = {
  title: "Study in Germany — Bachelor's, Master's, Ausbildung & Medical PG",
  description:
    "Expert guidance for studying in Germany. Bachelor's degrees, Master's programmes, Ausbildung vocational training, and Medical PG. Start your German education journey with Akshar Visa Immigration.",
  openGraph: {
    title: "Study in Germany | Akshar Visa Immigration",
    description:
      "Bachelor's, Master's, Ausbildung, and Medical PG programmes in Germany.",
  },
};

const PROGRAMMES = [
  {
    title: "Bachelor's in Germany",
    icon: "🎓",
    description:
      "Germany's undergraduate programmes are globally recognised for their academic rigour and practical approach. With tuition-free or low-fee universities, it's one of the most cost-effective options worldwide.",
    fields: [
      "Technology & Engineering",
      "Medicine & Pharmacy",
      "Natural Sciences",
      "Business & Finance",
      "Biotechnology",
      "Digital Media & Gaming",
      "Sustainability & Agriculture",
    ],
    requirements: [
      "Completed 10+2 / Higher Secondary",
      "German language (B2/C1) or English-taught programmes",
      "IELTS/PTE/TOEFL for English-medium",
      "APS certificate for Indian students",
      "Statement of Purpose",
    ],
  },
  {
    title: "Master's in Germany",
    icon: "🏛️",
    description:
      "Advance your career with Germany's prestigious postgraduate programmes. Earn a globally recognised degree from universities that drive world-class research and innovation.",
    fields: [
      "MBBS & Medicine",
      "Engineering & Technology",
      "International Business",
      "Arts & Music",
      "Pharmacy",
      "Neurology & Physics",
      "Global Logistics",
    ],
    requirements: [
      "Recognised Bachelor's degree",
      "Minimum GPA requirement (varies by programme)",
      "German language (B2/C1) or English proficiency",
      "Statement of Purpose & LORs",
      "APS certificate",
    ],
  },
  {
    title: "Ausbildung (Vocational Training)",
    icon: "🏭",
    description:
      "Germany's world-renowned dual education system — combine classroom learning with paid workplace apprenticeships. Earn a monthly salary while studying and gain a certification recognised across Europe.",
    fields: [
      "Mechatronics & Engineering",
      "Healthcare & Nursing",
      "IT & Technology",
      "Business Administration",
      "Hospitality & Tourism",
      "Retail & Commerce",
    ],
    requirements: [
      "18 years or older",
      "Completed 10+2 or equivalent",
      "German language proficiency (A2–B1)",
      "Valid passport",
      "Training contract from German employer",
    ],
  },
  {
    title: "Medical PG in Germany",
    icon: "🏥",
    description:
      "Post-graduate medical training in Germany's state-of-the-art hospitals. Authorised to perform medical procedures with high prospects of permanent residence.",
    fields: [
      "General Medicine",
      "Surgery",
      "Internal Medicine",
      "Neurology",
      "Paediatrics",
      "Radiology",
    ],
    requirements: [
      "MBBS from recognised Indian university",
      "German language (B2/C1) mandatory",
      "Approbation (German medical licence)",
      "Kenntnisprüfung or Gleichwertigkeitsprüfung",
      "Registration with German Medical Chamber",
    ],
  },
];

const BENEFITS = [
  "Tuition-free or very low-cost education at state universities",
  "World-class quality education ('Made in Germany' seal)",
  "Gateway to permanent residence in 3–5 years",
  "Spouse can work full time",
  "High demand for skilled graduates",
  "Central European location with easy Schengen travel",
  "State-of-the-art research facilities",
  "Strong employment prospects post-graduation",
];

export default function StudyInGermanyPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-40 pb-24 overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 55%, #1d4ed8 100%)",
        }}
      >
        <div className="absolute top-10 right-10 text-9xl opacity-10 select-none">🇩🇪</div>
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="relative max-w-4xl mx-auto px-6 text-white">
          <span className="inline-block text-blue-300 font-semibold text-sm uppercase tracking-widest mb-5">
            Study Abroad
          </span>
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Are You Planning to{" "}
            <span className="text-yellow-400">Study in Germany?</span>
          </h1>
          <p className="text-blue-100 text-xl leading-relaxed max-w-3xl mb-8">
            German higher education is one of the best in the world. Whether
            it&apos;s engineering, medicine, business, or the arts — a &ldquo;Made in
            Germany&rdquo; degree opens doors worldwide.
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

      {/* Why Germany */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2
                className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-6"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Why Choose Germany for Your Education?
              </h2>
              <p className="text-slate-600 leading-relaxed mb-8">
                Germany consistently ranks among the world&apos;s top study
                destinations — and for good reason. From near-zero tuition fees
                at state universities to a booming job market and a clear path
                to permanent residency, Germany offers an unbeatable combination
                of quality and opportunity.
              </p>
              <div className="grid sm:grid-cols-2 gap-3">
                {BENEFITS.map((benefit) => (
                  <div key={benefit} className="flex items-start gap-2.5">
                    <CheckCircle2 size={16} className="text-green-500 shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-600">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick facts */}
            <div className="grid grid-cols-2 gap-5">
              {[
                { value: "400+", label: "Universities & Colleges", color: "bg-blue-600" },
                { value: "20,000+", label: "Programmes in English", color: "bg-green-600" },
                { value: "€0", label: "Tuition at State Universities", color: "bg-purple-600" },
                { value: "3–5 yrs", label: "Path to Permanent Residency", color: "bg-orange-500" },
              ].map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-2xl p-6 text-white"
                  style={{ background: `linear-gradient(135deg, ${fact.color.replace("bg-", "")} 0%, ${fact.color.replace("bg-", "")}99 100%)` }}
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

      {/* Programmes */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2
              className="text-3xl sm:text-4xl font-extrabold text-slate-900"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Programmes We Support
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PROGRAMMES.map((prog) => (
              <div
                key={prog.title}
                className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm"
              >
                <div className="text-4xl mb-4">{prog.icon}</div>
                <h3
                  className="text-xl font-bold text-slate-900 mb-3"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {prog.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-5">
                  {prog.description}
                </p>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <p className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Fields Available
                    </p>
                    <ul className="space-y-1">
                      {prog.fields.map((f) => (
                        <li key={f} className="flex items-center gap-1.5 text-xs text-slate-600">
                          <span className="w-1 h-1 rounded-full bg-blue-500 shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Requirements
                    </p>
                    <ul className="space-y-1">
                      {prog.requirements.map((r) => (
                        <li key={r} className="flex items-center gap-1.5 text-xs text-slate-600">
                          <span className="w-1 h-1 rounded-full bg-green-500 shrink-0" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20 text-white text-center"
        style={{ background: "linear-gradient(135deg, #1d4ed8 0%, #7c3aed 100%)" }}
      >
        <div className="max-w-3xl mx-auto px-6">
          <GraduationCap size={48} className="mx-auto mb-5 opacity-80" />
          <h2
            className="text-3xl sm:text-4xl font-extrabold mb-5"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Ready to Start Your German Education Journey?
          </h2>
          <p className="text-blue-100 mb-8">
            Our Germany specialist team will guide you through the entire
            process — from programme selection to visa approval.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-700 font-bold rounded-2xl hover:bg-blue-50 transition-all hover:scale-105"
          >
            Book Free Consultation <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
