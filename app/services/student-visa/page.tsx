import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, ArrowRight, GraduationCap } from "lucide-react";

export const metadata: Metadata = {
  title: "Student Visa Services — Study Abroad with Akshar",
  description:
    "Expert student visa services for Germany, Canada, UK, Australia, and USA. 14+ years of experience helping students achieve their international education dreams.",
};

const destinations = [
  { country: "Germany", flag: "🇩🇪", href: "/study-in-germany" },
  { country: "Canada", flag: "🇨🇦", href: "/study-in-canada" },
  { country: "United Kingdom", flag: "🇬🇧", href: "/study-in-uk" },
  { country: "Australia", flag: "🇦🇺", href: "/study-abroad" },
  { country: "USA", flag: "🇺🇸", href: "/study-abroad" },
  { country: "Netherlands", flag: "🇳🇱", href: "/study-abroad" },
];

const services = [
  "University & course selection guidance",
  "Eligibility assessment and profiling",
  "Application preparation and submission",
  "Scholarship and funding guidance",
  "Student visa documentation support",
  "Visa interview preparation",
  "Accommodation and pre-departure guidance",
  "Post-arrival support and orientation",
];

const docs = [
  "Valid passport (minimum 1 year validity)",
  "Academic transcripts and certificates",
  "Language test scores (IELTS / TOEFL / PTE)",
  "Offer letter from the university",
  "Proof of funds / financial statements",
  "Statement of Purpose (SOP)",
  "Letters of Recommendation (LORs)",
  "Health insurance documents",
];

export default function StudentVisaPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-40 pb-24 overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #0f172a 0%, #1e3a8a 55%, #1d4ed8 100%)",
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
            Visa Services
          </span>
          <div className="w-16 h-16 rounded-2xl bg-blue-500/30 flex items-center justify-center mx-auto mb-6">
            <GraduationCap size={32} className="text-blue-300" />
          </div>
          <h1
            className="text-4xl sm:text-5xl font-extrabold mb-6"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Student Visa{" "}
            <span className="text-yellow-400">Services</span>
          </h1>
          <p className="text-blue-100 text-xl max-w-2xl mx-auto mb-10">
            14+ years of expertise guiding students through bachelor&apos;s, master&apos;s, PhD,
            and language course applications worldwide.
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

      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-14">
          {/* What we offer */}
          <div>
            <h2
              className="text-2xl font-extrabold text-slate-900 mb-6"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              What We Offer
            </h2>
            <div className="space-y-3">
              {services.map((s) => (
                <div key={s} className="flex items-start gap-3">
                  <CheckCircle size={18} className="text-blue-500 mt-0.5 shrink-0" />
                  <span className="text-slate-600 text-sm">{s}</span>
                </div>
              ))}
            </div>
          </div>
          {/* Required docs */}
          <div>
            <h2
              className="text-2xl font-extrabold text-slate-900 mb-6"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Typical Documents Required
            </h2>
            <div className="space-y-3">
              {docs.map((d) => (
                <div key={d} className="flex items-start gap-3">
                  <CheckCircle size={18} className="text-green-500 mt-0.5 shrink-0" />
                  <span className="text-slate-600 text-sm">{d}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-400 mt-4">
              * Requirements vary by destination country. Our advisors will
              provide a personalised checklist.
            </p>
          </div>
        </div>
      </section>

      {/* Destinations */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-5xl mx-auto px-6">
          <h2
            className="text-2xl font-extrabold text-slate-900 mb-8 text-center"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Popular Study Destinations
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {destinations.map((d) => (
              <Link
                key={d.country}
                href={d.href}
                className="bg-white rounded-2xl border border-slate-100 p-5 flex items-center gap-3 hover:shadow-md hover:border-blue-200 transition-all"
              >
                <span className="text-3xl">{d.flag}</span>
                <span className="font-semibold text-slate-700">{d.country}</span>
                <ArrowRight size={14} className="text-slate-400 ml-auto" />
              </Link>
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
            Ready to Begin Your International Education Journey?
          </h2>
          <p className="text-blue-100 mb-8">
            Our student visa specialists are here to guide you every step of the way.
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
