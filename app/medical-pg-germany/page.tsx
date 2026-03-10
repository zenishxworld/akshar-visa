import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, ArrowRight, Stethoscope } from "lucide-react";

export const metadata: Metadata = {
  title: "Medical PG in Germany — Postgraduate Medical Training",
  description:
    "Pursue postgraduate medical training in Germany's world-class hospitals. High PR chances, state-of-the-art facilities, and globally recognised qualifications for MBBS graduates.",
  openGraph: {
    title: "Medical PG in Germany — Akshar Visa Immigration",
    description:
      "World-class medical postgraduate training in Germany for MBBS graduates. State-of-the-art hospitals, PR pathway, and financial support available.",
  },
};

const benefits = [
  {
    title: "State-of-the-Art Facilities",
    desc: "Train in Germany's modern university hospitals equipped with cutting-edge medical technology.",
    icon: "🏥",
  },
  {
    title: "Globally Recognised Degree",
    desc: "German medical qualifications are internationally respected and open doors worldwide.",
    icon: "🎓",
  },
  {
    title: "Financial Support",
    desc: "Resident doctors receive a competitive salary (€3,500–€5,500/month) during their specialisation.",
    icon: "💶",
  },
  {
    title: "Permanent Residency Pathway",
    desc: "Medical professionals are in high demand — strong track record of obtaining German PR.",
    icon: "🏡",
  },
  {
    title: "Low Unemployment Rate",
    desc: "Germany faces a shortage of doctors, making medical PG graduates highly sought after.",
    icon: "📈",
  },
  {
    title: "Quality of Life",
    desc: "Excellent work-life balance, social security, and one of Europe's highest living standards.",
    icon: "⭐",
  },
];

const process = [
  {
    step: "01",
    title: "German Language (B2/C1)",
    desc: "Medical German proficiency (Fachsprachenprüfung – FSP) is mandatory. We provide structured coaching.",
  },
  {
    step: "02",
    title: "Approbation (Medical License)",
    desc: "We guide you through the recognition of your MBBS degree and the Approbation application process.",
  },
  {
    step: "03",
    title: "Hospital Job Search",
    desc: "We assist in identifying hospitals and clinics offering Facharzt (specialist) training for your field.",
  },
  {
    step: "04",
    title: "Visa Application",
    desc: "Full support for Job Seeker Visa or employment visa for certified medical professionals.",
  },
  {
    step: "05",
    title: "Relocation & Settlement",
    desc: "Guidance on registration, accommodation, insurance, and integrating into German medical culture.",
  },
];

const specialisations = [
  "Internal Medicine",
  "Surgery & Orthopaedics",
  "Gynaecology & Obstetrics",
  "Paediatrics",
  "Radiology",
  "Anaesthesiology",
  "Neurology",
  "Psychiatry",
  "Dermatology",
  "Cardiology",
  "Oncology",
  "Emergency Medicine",
];

export default function MedicalPGGermanyPage() {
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
            🇩🇪 Medical Specialisation in Germany
          </span>
          <h1
            className="text-4xl sm:text-5xl font-extrabold mb-6 leading-tight"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Medical PG in Germany —{" "}
            <span className="text-yellow-400">World-Class Training</span>
          </h1>
          <p className="text-red-100 text-xl max-w-2xl mx-auto mb-10">
            Germany offers MBBS graduates an exceptional pathway to postgraduate
            medical specialisation with a competitive salary, high PR success
            rates, and globally recognised qualifications.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/contact"
              className="px-8 py-4 bg-yellow-400 text-slate-900 rounded-2xl font-bold hover:bg-yellow-300 transition-colors"
            >
              Book Free Consultation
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

      {/* Key Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            {[
              { val: "€3,500+", label: "Monthly Resident Salary" },
              { val: "5–6 Yrs", label: "Specialist Training Duration" },
              { val: "50K+", label: "Doctor Vacancies in Germany" },
              { val: "B2/C1", label: "German Language Required" },
            ].map((s) => (
              <div key={s.label} className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <p className="text-3xl font-extrabold text-red-700 mb-1">{s.val}</p>
                <p className="text-sm text-slate-500 font-medium">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2
              className="text-3xl font-extrabold text-slate-900 mb-4"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Why Medical PG in Germany?
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              Germany is one of the top destinations for international medical
              graduates seeking world-class postgraduate training.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b) => (
              <div key={b.title} className="bg-white rounded-2xl border border-slate-100 p-6 hover:shadow-md transition-shadow">
                <span className="text-3xl mb-4 block">{b.icon}</span>
                <h3 className="font-bold text-slate-900 mb-2">{b.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialisations */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2
              className="text-3xl font-extrabold text-slate-900 mb-4"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Popular Specialisation Areas
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {specialisations.map((s) => (
              <div
                key={s}
                className="flex items-center gap-2 bg-red-50 border border-red-100 rounded-xl px-4 py-3"
              >
                <Stethoscope size={14} className="text-red-500 shrink-0" />
                <span className="text-sm font-medium text-slate-700">{s}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2
              className="text-3xl font-extrabold text-slate-900 mb-4"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Our Step-by-Step Process
            </h2>
          </div>
          <div className="space-y-6">
            {process.map((p) => (
              <div key={p.step} className="flex gap-6 items-start">
                <div className="w-14 h-14 rounded-2xl bg-red-700 flex items-center justify-center shrink-0 text-white font-extrabold text-lg">
                  {p.step}
                </div>
                <div className="pt-2">
                  <h3 className="font-bold text-slate-900 text-lg mb-1">{p.title}</h3>
                  <p className="text-slate-500 text-sm">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-slate-50 rounded-3xl border border-slate-100 p-10">
            <h2
              className="text-2xl font-extrabold text-slate-900 mb-6"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Eligibility Requirements
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                "MBBS degree (recognised by German authorities)",
                "German language B2/C1 (Fachsprachenprüfung)",
                "Approbation or Berufserlaubnis licence",
                "Registered medical practitioner in home country",
                "Valid passport (minimum 3 years)",
                "No criminal record",
                "Training contract from a German hospital",
                "Proof of financial means during initial period",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle size={18} className="text-green-500 mt-0.5 shrink-0" />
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
            Ready to Advance Your Medical Career in Germany?
          </h2>
          <p className="text-blue-100 mb-8">
            Our specialist advisors will guide you through every step — from
            language coaching to securing your hospital placement.
          </p>
          <Link
            href="/contact"
            className="px-8 py-4 bg-yellow-400 text-slate-900 rounded-2xl font-bold hover:bg-yellow-300 transition-colors inline-flex items-center gap-2"
          >
            Book Free Consultation <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
