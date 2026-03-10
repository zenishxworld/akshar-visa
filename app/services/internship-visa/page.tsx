import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, ArrowRight, ClipboardList } from "lucide-react";

export const metadata: Metadata = {
  title: "Student Internship Visa — International Work Experience",
  description:
    "Gain international work experience with the right student internship visa. J-1, Schengen, and Working Holiday visas handled by Akshar Visa Immigration.",
};

const visaTypes = [
  {
    title: "J-1 Exchange Visitor Visa (USA)",
    desc: "For students undertaking internships in the United States as part of Exchange Visitor Programme.",
    icon: "🇺🇸",
  },
  {
    title: "Schengen Internship Visa",
    desc: "For paid or unpaid internships across Germany, France, Netherlands, and other Schengen countries.",
    icon: "🇪🇺",
  },
  {
    title: "Working Holiday Visa",
    desc: "For young adults (18–35) combining work and travel in Australia, New Zealand, Canada, and more.",
    icon: "🌏",
  },
  {
    title: "UK Graduate Visa",
    desc: "Allows international graduates from UK universities to work or seek employment for 2 years after graduating.",
    icon: "🇬🇧",
  },
];

const services = [
  "Internship visa eligibility assessment",
  "Host organisation and employer matching support",
  "Visa document preparation",
  "Letter of acceptance and contract review",
  "Application submission and tracking",
  "Pre-departure orientation",
  "Health and travel insurance guidance",
  "Foreign language test preparation (if required)",
];

const benefits = [
  "Build an internationally recognised CV",
  "Earn income while gaining real-world experience",
  "Network with global industry professionals",
  "Gain cultural exposure and language skills",
  "Pathway to a full-time work visa or PR",
  "Enhance your postgraduate employment prospects",
];

export default function InternshipVisaPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-40 pb-24 overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #0f172a 0%, #701a75 55%, #86198f 100%)",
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
          <span className="inline-block text-pink-300 font-semibold text-sm uppercase tracking-widest mb-5">
            Visa Services
          </span>
          <div className="w-16 h-16 rounded-2xl bg-pink-500/30 flex items-center justify-center mx-auto mb-6">
            <ClipboardList size={32} className="text-pink-300" />
          </div>
          <h1
            className="text-4xl sm:text-5xl font-extrabold mb-6"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Student Internship Visa{" "}
            <span className="text-yellow-400">Services</span>
          </h1>
          <p className="text-pink-100 text-xl max-w-2xl mx-auto mb-10">
            Gain international work experience and open doors to a global
            career. We handle every aspect of your internship visa application.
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
              Internship Visa Types
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {visaTypes.map((v) => (
              <div key={v.title} className="bg-slate-50 rounded-2xl border border-slate-100 p-6 hover:shadow-md transition-shadow">
                <span className="text-3xl mb-4 block">{v.icon}</span>
                <h3 className="font-bold text-slate-900 mb-2 text-sm">{v.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services + Benefits */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12">
          <div>
            <h2
              className="text-2xl font-extrabold text-slate-900 mb-6"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Our Services
            </h2>
            <div className="space-y-3">
              {services.map((s) => (
                <div key={s} className="flex items-start gap-3">
                  <CheckCircle size={18} className="text-pink-500 mt-0.5 shrink-0" />
                  <span className="text-slate-600 text-sm">{s}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2
              className="text-2xl font-extrabold text-slate-900 mb-6"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Why Do an International Internship?
            </h2>
            <div className="space-y-3">
              {benefits.map((b) => (
                <div key={b} className="flex items-start gap-3">
                  <CheckCircle size={18} className="text-green-500 mt-0.5 shrink-0" />
                  <span className="text-slate-600 text-sm">{b}</span>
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
            Ready to Launch Your International Career?
          </h2>
          <p className="text-blue-100 mb-8">
            Our internship visa specialists will help you land the right placement and obtain the correct visa.
          </p>
          <Link
            href="/contact"
            className="px-8 py-4 bg-yellow-400 text-slate-900 rounded-2xl font-bold hover:bg-yellow-300 transition-colors inline-flex items-center gap-2"
          >
            Get Free Consultation <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
