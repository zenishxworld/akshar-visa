import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, ArrowRight, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "Family Reunion Visa Services — Reunite with Your Loved Ones",
  description:
    "Compassionate family reunion visa services. Reunite with your spouse, children, or parents abroad. Expert guidance for Germany, UK, Canada, and more.",
};

const visaTypes = [
  {
    title: "Spouse / Partner Visa",
    desc: "Join your spouse or civil partner who is legally residing in Germany, UK, Canada, or another destination.",
    icon: "💑",
  },
  {
    title: "Child Visa",
    desc: "Bring your minor children to join you abroad. We handle dependent visa applications for all destinations.",
    icon: "👨‍👩‍👦",
  },
  {
    title: "Parent / Dependent Visa",
    desc: "Bring elderly parents or dependent family members to live with you abroad.",
    icon: "👴",
  },
  {
    title: "German Family Reunion",
    desc: "Familiennachzug — Germany's family reunification process for spouses and children of residents.",
    icon: "🇩🇪",
  },
];

const services = [
  "Eligibility and relationship status assessment",
  "Sponsor requirement guidance",
  "Document collection and authentication",
  "Apostille and legalisation support",
  "Application preparation and submission",
  "Embassy appointment scheduling assistance",
  "Interview preparation coaching",
  "Post-arrival registration support",
];

const docs = [
  "Valid passports for all family members",
  "Marriage certificate (apostilled)",
  "Birth certificates for children",
  "Sponsor's residence permit and income proof",
  "Proof of adequate accommodation",
  "Health insurance for all family members",
  "Language test results (where required)",
  "Recent passport-size photographs",
];

export default function FamilyReunionVisaPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-40 pb-24 overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #0f172a 0%, #7f1d1d 55%, #991b1b 100%)",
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
          <span className="inline-block text-red-300 font-semibold text-sm uppercase tracking-widest mb-5">
            Visa Services
          </span>
          <div className="w-16 h-16 rounded-2xl bg-red-500/30 flex items-center justify-center mx-auto mb-6">
            <Users size={32} className="text-red-300" />
          </div>
          <h1
            className="text-4xl sm:text-5xl font-extrabold mb-6"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Family Reunion Visa{" "}
            <span className="text-yellow-400">Services</span>
          </h1>
          <p className="text-red-100 text-xl max-w-2xl mx-auto mb-10">
            Reunite with your loved ones across borders. Our compassionate and
            experienced team guides you through every step of the family
            reunion visa process.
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
              Family Visa Types We Handle
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {visaTypes.map((v) => (
              <div key={v.title} className="bg-slate-50 rounded-2xl border border-slate-100 p-6 text-center hover:shadow-md transition-shadow">
                <span className="text-4xl mb-4 block">{v.icon}</span>
                <h3 className="font-bold text-slate-900 mb-2">{v.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services + Docs */}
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
                  <CheckCircle size={18} className="text-red-500 mt-0.5 shrink-0" />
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
              Documents Typically Required
            </h2>
            <div className="space-y-3">
              {docs.map((d) => (
                <div key={d} className="flex items-start gap-3">
                  <CheckCircle size={18} className="text-green-500 mt-0.5 shrink-0" />
                  <span className="text-slate-600 text-sm">{d}</span>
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
            Ready to Reunite Your Family?
          </h2>
          <p className="text-blue-100 mb-8">
            Our compassionate advisors will help you navigate the process and bring your family together.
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
