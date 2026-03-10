import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Study in Canada — Student Visa & University Admissions",
  description:
    "Expert guidance for studying in Canada. Student visa, university admission, and settlement support for Indian students. Start your Canadian education journey with Akshar Visa Immigration.",
  openGraph: {
    title: "Study in Canada | Akshar Visa Immigration",
    description: "Student visa and admissions support for top Canadian universities.",
  },
};

const BENEFITS = [
  "World-class universities ranked globally",
  "Post-Graduate Work Permit (PGWP) after graduation",
  "Part-time work allowed during studies",
  "Clear pathway to Canadian Permanent Residency",
  "Welcoming multicultural environment",
  "Affordable tuition compared to UK/USA",
  "High quality of life and safety",
  "English and French-speaking options",
];

const TOP_UNIVERSITIES = [
  "University of Toronto",
  "University of British Columbia",
  "McGill University",
  "University of Waterloo",
  "McMaster University",
  "University of Alberta",
  "York University",
  "Ryerson University (Toronto Metropolitan)",
];

export default function StudyInCanadaPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-40 pb-24 overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #0f172a 0%, #7f1d1d 40%, #dc2626 100%)",
        }}
      >
        <div className="absolute top-10 right-10 text-9xl opacity-10 select-none">🇨🇦</div>
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="relative max-w-4xl mx-auto px-6 text-white">
          <span className="inline-block text-red-300 font-semibold text-sm uppercase tracking-widest mb-5">
            Study Abroad
          </span>
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Are You Planning to{" "}
            <span className="text-yellow-400">Study in Canada?</span>
          </h1>
          <p className="text-red-100 text-xl leading-relaxed max-w-3xl mb-8">
            Canada has emerged as the top choice for Indian students — combining
            world-class education with a clear pathway to permanent residency in
            one of the world&apos;s most welcoming nations.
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
                Why Choose Canada for Higher Education?
              </h2>
              <p className="text-slate-600 leading-relaxed mb-8">
                Canada consistently ranks among the best countries for
                international students. Its diverse, inclusive culture combined
                with affordable education, generous work rights, and excellent
                post-study immigration pathways make it an outstanding choice
                for Indian students.
              </p>
              <div className="grid sm:grid-cols-2 gap-3 mb-10">
                {BENEFITS.map((b) => (
                  <div key={b} className="flex items-start gap-2.5">
                    <CheckCircle2 size={16} className="text-red-500 shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-600">{b}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* University list */}
            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100">
              <h3
                className="font-bold text-xl text-slate-900 mb-6"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Top Universities We Support
              </h3>
              <div className="space-y-3">
                {TOP_UNIVERSITIES.map((uni, i) => (
                  <div
                    key={uni}
                    className="flex items-center gap-3 p-3 bg-white rounded-xl border border-slate-100"
                  >
                    <span className="w-6 h-6 rounded-full bg-red-100 text-red-700 text-xs font-bold flex items-center justify-center shrink-0">
                      {i + 1}
                    </span>
                    <span className="text-sm font-medium text-slate-700">{uni}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2
              className="text-3xl sm:text-4xl font-extrabold text-slate-900"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Canada Student Visa Process
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: "01", title: "IELTS / PTE", desc: "Achieve the required English language score" },
              { step: "02", title: "University Application", desc: "Apply and receive your Letter of Acceptance (LOA)" },
              { step: "03", title: "Biometrics & SOP", desc: "Submit biometrics, Statement of Purpose, and financial proof" },
              { step: "04", title: "Visa Approval", desc: "Receive your Study Permit and travel to Canada" },
            ].map((s) => (
              <div key={s.step} className="bg-white rounded-2xl p-6 border border-slate-100 text-center">
                <span
                  className="block text-4xl font-extrabold text-red-500 mb-3"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {s.step}
                </span>
                <h3
                  className="font-bold text-slate-900 mb-2"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {s.title}
                </h3>
                <p className="text-slate-500 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2
            className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-5"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Your Canadian Dream Starts Here
          </h2>
          <p className="text-slate-500 mb-8">
            Our Canada visa specialists will guide you through every step —
            from selecting the right programme to landing at your institution.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-2xl shadow-lg transition-all hover:scale-105"
          >
            Book Free Consultation <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
