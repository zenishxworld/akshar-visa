import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, ArrowRight, Plane } from "lucide-react";

export const metadata: Metadata = {
  title: "Tourist & Visitor Visa Services — Akshar Visa Immigration",
  description:
    "Expert tourist and visitor visa services for Schengen, UK, USA, Canada, and more. C Type, D Type, and short-stay visa applications handled end-to-end.",
};

const visaTypes = [
  {
    title: "C Type Schengen Visa",
    desc: "Short-stay visa for up to 90 days within the Schengen Area. Covers tourism, business, and family visits.",
    icon: "🇪🇺",
  },
  {
    title: "D Type Long-Stay Visa",
    desc: "For stays exceeding 90 days in a single Schengen country — study, work, or family reunion.",
    icon: "📆",
  },
  {
    title: "UK Visitor Visa",
    desc: "Standard visitor visa for tourism, visiting friends and family, or short business trips to the UK.",
    icon: "🇬🇧",
  },
  {
    title: "USA B1/B2 Visa",
    desc: "Tourist (B2) and business visitor (B1) visa for the United States.",
    icon: "🇺🇸",
  },
  {
    title: "Canada Visitor Visa",
    desc: "Temporary residence visa allowing travel to Canada for tourism and family visits.",
    icon: "🇨🇦",
  },
  {
    title: "Australia Tourist Visa",
    desc: "subclass 600 visitor visa for short stays in Australia for tourism and business purposes.",
    icon: "🇦🇺",
  },
];

const documents = [
  "Valid passport (minimum 6 months validity)",
  "Completed visa application form",
  "Recent passport-size photographs",
  "Proof of accommodation (hotel bookings / invitation letter)",
  "Return flight tickets",
  "Bank statements (last 3–6 months)",
  "Travel insurance with minimum €30,000 cover",
  "No-objection letter (if employed)",
  "Income tax returns / pay slips",
  "Previous visa copies (if available)",
];

export default function TouristVisaPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-40 pb-24 overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #0f172a 0%, #78350f 55%, #92400e 100%)",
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
          <span className="inline-block text-amber-300 font-semibold text-sm uppercase tracking-widest mb-5">
            Visa Services
          </span>
          <div className="w-16 h-16 rounded-2xl bg-amber-500/30 flex items-center justify-center mx-auto mb-6">
            <Plane size={32} className="text-amber-300" />
          </div>
          <h1
            className="text-4xl sm:text-5xl font-extrabold mb-6"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Tourist &amp; Visitor Visa{" "}
            <span className="text-yellow-400">Services</span>
          </h1>
          <p className="text-amber-100 text-xl max-w-2xl mx-auto mb-10">
            Explore the world confidently with our end-to-end tourist visa
            services. We handle every detail so you can focus on your journey.
          </p>
          <Link
            href="/contact"
            className="px-8 py-4 bg-yellow-400 text-slate-900 rounded-2xl font-bold hover:bg-yellow-300 transition-colors inline-flex items-center gap-2"
          >
            Book Free Consultation <ArrowRight size={18} />
          </Link>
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

      {/* Visa Types */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2
              className="text-3xl font-extrabold text-slate-900 mb-4"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Tourist Visa Types We Handle
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visaTypes.map((v) => (
              <div key={v.title} className="bg-slate-50 rounded-2xl border border-slate-100 p-6 hover:shadow-md transition-shadow">
                <span className="text-3xl mb-4 block">{v.icon}</span>
                <h3 className="font-bold text-slate-900 mb-2">{v.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Documents */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-6">
          <h2
            className="text-2xl font-extrabold text-slate-900 mb-8 text-center"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Typical Documents Required
          </h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {documents.map((d) => (
              <div key={d} className="flex items-start gap-3 bg-white rounded-xl border border-slate-100 p-4">
                <CheckCircle size={16} className="text-amber-500 mt-0.5 shrink-0" />
                <span className="text-slate-600 text-sm">{d}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-400 mt-4 text-center">
            * Requirements vary by destination country. Our advisors provide a personalised checklist.
          </p>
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
            Planning Your Next Trip Abroad?
          </h2>
          <p className="text-blue-100 mb-8">
            Let us take the stress out of your visa application so you can focus on your travel.
          </p>
          <Link
            href="/contact"
            className="px-8 py-4 bg-yellow-400 text-slate-900 rounded-2xl font-bold hover:bg-yellow-300 transition-colors inline-flex items-center gap-2"
          >
            Start Your Visa Application <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
