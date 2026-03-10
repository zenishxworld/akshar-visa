import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, ArrowRight, Briefcase } from "lucide-react";

export const metadata: Metadata = {
  title: "Work Visa Services — Work Abroad with Akshar",
  description:
    "Expert work visa services for Germany, Canada, UK, and more. Investment visas, business expansion visas, and project visas handled by seasoned immigration experts.",
};

const visaTypes = [
  {
    title: "Investment Visa",
    desc: "For entrepreneurs looking to invest and establish a business in their target country.",
    icon: "💼",
  },
  {
    title: "Business Expansion Visa",
    desc: "Supporting companies expanding their operations internationally.",
    icon: "🏢",
  },
  {
    title: "Project Visa",
    desc: "For skilled professionals sent abroad for specific project assignments.",
    icon: "📋",
  },
  {
    title: "Skilled Worker Visa",
    desc: "For qualified professionals with recognised degrees and job offers abroad.",
    icon: "🔧",
  },
  {
    title: "Job Seeker Visa",
    desc: "Allows qualified professionals to travel to Germany to search for employment.",
    icon: "🔍",
  },
  {
    title: "Blue Card EU",
    desc: "EU work permit for highly qualified non-EU nationals with a university degree.",
    icon: "💳",
  },
];

const services = [
  "Work visa eligibility assessment",
  "Employer-sponsored visa process support",
  "Degree recognition guidance",
  "Blue Card EU application assistance",
  "Job search guidance and employer matching",
  "Document preparation and verification",
  "Visa interview preparation",
  "Relocation and post-arrival support",
];

export default function WorkVisaPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-40 pb-24 overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #0f172a 0%, #064e3b 55%, #065f46 100%)",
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
            Visa Services
          </span>
          <div className="w-16 h-16 rounded-2xl bg-green-500/30 flex items-center justify-center mx-auto mb-6">
            <Briefcase size={32} className="text-green-300" />
          </div>
          <h1
            className="text-4xl sm:text-5xl font-extrabold mb-6"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Work Visa{" "}
            <span className="text-yellow-400">Services</span>
          </h1>
          <p className="text-green-100 text-xl max-w-2xl mx-auto mb-10">
            Secure your career abroad with expert work visa support. We handle
            investment, business expansion, and specialist project visas
            seamlessly.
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

      {/* Visa types */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2
              className="text-3xl font-extrabold text-slate-900 mb-4"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Work Visa Categories We Handle
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visaTypes.map((v) => (
              <div
                key={v.title}
                className="bg-slate-50 rounded-2xl border border-slate-100 p-6 hover:shadow-md transition-shadow"
              >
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
            Our Work Visa Services
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {services.map((s) => (
              <div key={s} className="flex items-start gap-3 bg-white rounded-xl border border-slate-100 p-4">
                <CheckCircle size={18} className="text-green-500 mt-0.5 shrink-0" />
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
            Ready to Advance Your Career Internationally?
          </h2>
          <p className="text-blue-100 mb-8">
            Our work visa specialists will find the right pathway for your
            skills and career goals.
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
