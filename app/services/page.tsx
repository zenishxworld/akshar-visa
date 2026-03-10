import type { Metadata } from "next";
import Link from "next/link";
import {
  GraduationCap,
  Briefcase,
  Home,
  Plane,
  ClipboardList,
  Users,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { VISA_SERVICES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Services — Comprehensive Visa & Immigration Solutions",
  description:
    "Explore our full range of visa and immigration services: student visa, work visa, tourist visa, residence visa, family reunion visa, and student internship visa.",
  openGraph: {
    title: "Visa & Immigration Services | Akshar Visa Immigration",
    description:
      "Comprehensive visa solutions for students, professionals, and families.",
  },
};

const ICONS: Record<string, React.ElementType> = {
  GraduationCap,
  Briefcase,
  Home,
  Plane,
  ClipboardList,
  Users,
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-40 pb-20 overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 55%, #1d4ed8 100%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="relative max-w-4xl mx-auto px-6 text-center text-white">
          <span className="inline-block text-blue-300 font-semibold text-sm uppercase tracking-widest mb-5">
            Services
          </span>
          <h1
            className="text-4xl sm:text-5xl font-extrabold mb-6"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Enabling Your Immigration{" "}
            <span className="text-yellow-400">Successfully</span>
          </h1>
          <p className="text-blue-100 text-xl max-w-2xl mx-auto">
            Comprehensive visa and immigration solutions tailored to your unique
            goals — from student visas to family reunions.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none">
            <path d="M0 60L1440 60L1440 0C1200 40 800 55 400 30C200 15 60 5 0 10V60Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {VISA_SERVICES.map((service) => {
              const Icon = ICONS[service.icon];
              return (
                <article
                  key={service.id}
                  className="group bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-blue-900/10 hover:-translate-y-1 transition-all duration-300"
                >
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
                    style={{ backgroundColor: service.accent + "20" }}
                  >
                    {Icon && <Icon size={26} style={{ color: service.accent }} />}
                  </div>
                  <h2
                    className="text-xl font-bold text-slate-900 mb-3"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    {service.title}
                  </h2>
                  <p className="text-slate-500 text-sm leading-relaxed mb-5">
                    {service.description}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-slate-600">
                        <CheckCircle2 size={14} style={{ color: service.accent }} className="shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold transition-colors"
                    style={{ color: service.accent }}
                  >
                    Get Started <ArrowRight size={14} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trust indicators */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { value: "5,000+", label: "Visas Processed" },
              { value: "14+", label: "Years Experience" },
              { value: "11+", label: "Countries Covered" },
              { value: "98%", label: "Client Satisfaction" },
            ].map((stat) => (
              <div key={stat.label}>
                <div
                  className="text-4xl font-extrabold text-yellow-400 mb-1"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {stat.value}
                </div>
                <p className="text-blue-200 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2
            className="text-3xl font-extrabold text-slate-900 mb-5"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Not Sure Which Service You Need?
          </h2>
          <p className="text-slate-500 mb-8">
            Book a free consultation and our expert advisors will assess your
            profile and recommend the best path forward.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl shadow-lg shadow-blue-600/25 transition-all hover:scale-105"
          >
            Book Free Consultation <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
