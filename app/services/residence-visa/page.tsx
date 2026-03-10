import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, ArrowRight, Home } from "lucide-react";

export const metadata: Metadata = {
  title: "Residence Visa Services — Live Abroad Permanently",
  description:
    "Expert residence permit and permanent visa services for Germany, Canada, UK, and more. Permanent, humanitarian, and temporary residence pathways available.",
};

const visaTypes = [
  {
    title: "Permanent Residence Visa",
    desc: "Settle permanently in your chosen country with full rights to live, work, and access public services.",
    icon: "🏡",
  },
  {
    title: "German Niederlassungserlaubnis",
    desc: "Germany's permanent settlement permit for those who have lived and worked legally for 5+ years.",
    icon: "🇩🇪",
  },
  {
    title: "Canada PR (Express Entry)",
    desc: "Permanent residence through Canada's points-based Express Entry immigration system.",
    icon: "🇨🇦",
  },
  {
    title: "UK Indefinite Leave to Remain",
    desc: "Permanent UK residence status for those who have lived in the UK for a required qualifying period.",
    icon: "🇬🇧",
  },
  {
    title: "Humanitarian Residence",
    desc: "Residence based on humanitarian grounds or refugee status in accordance with international law.",
    icon: "🕊️",
  },
  {
    title: "Temporary Residence Permit",
    desc: "Time-limited permits for employment, study, family, or other qualifying reasons.",
    icon: "⏳",
  },
];

const services = [
  "Eligibility assessment for permanent residence",
  "Points-based system advisory (Canada, Australia)",
  "Language test preparation guidance",
  "Document preparation and legalisation",
  "Application preparation and submission",
  "Follow-up with immigration authorities",
  "PR card and settlement support",
  "Citizenship pathway guidance",
];

export default function ResidenceVisaPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-40 pb-24 overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #0f172a 0%, #3b0764 55%, #4c1d95 100%)",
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
          <span className="inline-block text-purple-300 font-semibold text-sm uppercase tracking-widest mb-5">
            Visa Services
          </span>
          <div className="w-16 h-16 rounded-2xl bg-purple-500/30 flex items-center justify-center mx-auto mb-6">
            <Home size={32} className="text-purple-300" />
          </div>
          <h1
            className="text-4xl sm:text-5xl font-extrabold mb-6"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Residence Visa{" "}
            <span className="text-yellow-400">Services</span>
          </h1>
          <p className="text-purple-100 text-xl max-w-2xl mx-auto mb-10">
            Obtain the right residential permit for a stable, fulfilling new life
            in your chosen country. We guide you through every step.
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
              Residence Visa Types We Handle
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

      {/* Services */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-6">
          <h2
            className="text-2xl font-extrabold text-slate-900 mb-8 text-center"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            How We Help You
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {services.map((s) => (
              <div key={s} className="flex items-start gap-3 bg-white rounded-xl border border-slate-100 p-4">
                <CheckCircle size={18} className="text-purple-500 mt-0.5 shrink-0" />
                <span className="text-slate-600 text-sm">{s}</span>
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
            Ready to Make Your Move Permanent?
          </h2>
          <p className="text-blue-100 mb-8">
            Our residence permit specialists will create a personalised roadmap for your permanent settlement.
          </p>
          <Link
            href="/contact"
            className="px-8 py-4 bg-yellow-400 text-slate-900 rounded-2xl font-bold hover:bg-yellow-300 transition-colors inline-flex items-center gap-2"
          >
            Talk to an Expert <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
