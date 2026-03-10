import type { Metadata } from "next";
import { motion } from "framer-motion";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, ArrowRight } from "lucide-react";
import { SITE } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us — Leading Immigration Consultants Since 2007",
  description:
    "Learn about Akshar Visa Immigration — India's trusted immigration consulting firm since 2007. Meet our founder Akshar Tank and discover our mission, vision, and values.",
  openGraph: {
    title: "About Akshar Visa Immigration",
    description:
      "India's trusted immigration consultants since 2007, led by founder Akshar Tank.",
  },
};

const MILESTONES = [
  { year: "2007", event: "Founded in Vadodara, Gujarat" },
  { year: "2012", event: "Expanded to Anand office" },
  { year: "2018", event: "Processed 1,000+ successful visas" },
  { year: "2022", event: "Opened Ahmedabad office" },
  { year: "2024", event: "5,000+ visas processed across 11 countries" },
];

const SUCCESS_RATES = [
  { label: "Student Visa", rate: 96 },
  { label: "Work Visa", rate: 91 },
  { label: "Tourist Visa", rate: 86 },
  { label: "Residence Visa", rate: 78 },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-40 pb-20 overflow-hidden"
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
            About Us
          </span>
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            India&apos;s Most Trusted{" "}
            <span className="text-yellow-400">Immigration Consultants</span>
          </h1>
          <p className="text-blue-100 text-xl leading-relaxed max-w-2xl mx-auto">
            Reliable, goal-oriented, and deeply knowledgeable — Akshar Visa
            Immigration has been transforming immigration journeys since 2007.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none">
            <path d="M0 60L1440 60L1440 0C1200 40 800 55 400 30C200 15 60 5 0 10V60Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Story section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-block text-blue-600 font-semibold text-sm uppercase tracking-widest mb-5">
                Our Story
              </span>
              <h2
                className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-6"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Leading Immigration Consulting Firm Based in India
              </h2>
              <p className="text-slate-600 leading-relaxed mb-5">
                Welcome to Akshar Visa Immigration — your trusted partner for
                expert visa consulting. Founded in 2007 by Akshar Tank in
                Vadodara, we have grown into one of India&apos;s most respected
                immigration consultancies with offices in Vadodara, Anand, and
                Ahmedabad.
              </p>
              <p className="text-slate-600 leading-relaxed mb-5">
                We specialise in personalised visa solutions for studying,
                working, or settling abroad. Our dedicated team simplifies the
                entire application process, providing expert guidance and
                unwavering support at every step. At Akshar, we pave the way
                for your dreams to become a reality.
              </p>
              <p className="text-slate-600 leading-relaxed">
                From Germany&apos;s world-class universities to Canada&apos;s
                welcoming communities and the UK&apos;s prestigious academic
                institutions — wherever you aspire to go, our expertise ensures
                a smooth, successful journey.
              </p>
            </div>

            {/* Founder card */}
            <div className="bg-gradient-to-br from-blue-50 to-slate-100 rounded-3xl p-8">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center text-white text-3xl font-extrabold mb-6 shadow-lg">
                A
              </div>
              <h3
                className="text-2xl font-bold text-slate-900 mb-1"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Akshar Tank
              </h3>
              <p className="text-blue-600 font-semibold mb-4">
                Founder & Managing Director
              </p>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                With over 14 years of expertise in international immigration and
                education consulting, Akshar Tank has personally guided
                thousands of students and professionals towards their global
                aspirations. His vision: make quality immigration consulting
                accessible to every aspiring Indian.
              </p>
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200">
                {[
                  { value: "14+", label: "Years Experience" },
                  { value: "5K+", label: "Visas Processed" },
                  { value: "3", label: "Offices" },
                ].map((s) => (
                  <div key={s.label} className="text-center">
                    <span
                      className="block text-2xl font-extrabold text-blue-700"
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                      {s.value}
                    </span>
                    <span className="text-xs text-slate-500">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2
              className="text-3xl sm:text-4xl font-extrabold text-slate-900"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Our Mission, Vision &amp; Values
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Mission",
                color: "bg-blue-600",
                content:
                  "To provide every aspiring student and professional with honest, expert-led immigration guidance — empowering confident, informed decisions that shape brighter futures.",
              },
              {
                title: "Vision",
                color: "bg-purple-600",
                content:
                  "To be recognised as India's most trusted immigration consulting firm — known not just for approvals, but for the life-changing journeys we enable.",
              },
              {
                title: "Values",
                color: "bg-green-600",
                content:
                  "Integrity in every interaction. Innovation in our processes. Excellence in outcomes. Empathy for every client's unique journey.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm"
              >
                <div
                  className={`w-12 h-12 ${item.color} rounded-2xl flex items-center justify-center mb-6`}
                >
                  <span className="text-white font-bold text-lg">
                    {item.title.charAt(0)}
                  </span>
                </div>
                <h3
                  className="font-bold text-xl text-slate-900 mb-3"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {item.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {item.content}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success rates */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-block text-blue-600 font-semibold text-sm uppercase tracking-widest mb-5">
                Our Track Record
              </span>
              <h2
                className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-6"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                The Impact of Our Expertise
              </h2>
              <p className="text-slate-600 mb-8 leading-relaxed">
                Our high approval rates reflect a meticulous approach to
                applications — from document preparation to embassy interviews.
                We don&apos;t just submit applications; we build cases.
              </p>
              <div className="space-y-5">
                {SUCCESS_RATES.map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-sm font-semibold text-slate-700">
                        {item.label}
                      </span>
                      <span className="text-sm font-bold text-blue-600">
                        {item.rate}%
                      </span>
                    </div>
                    <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-600 to-blue-400 rounded-full"
                        style={{ width: `${item.rate}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Timeline */}
            <div>
              <h3
                className="font-bold text-xl text-slate-900 mb-8"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Our Journey
              </h3>
              <div className="relative pl-8">
                <div className="absolute left-2 top-0 bottom-0 w-0.5 bg-slate-200" />
                {MILESTONES.map((m) => (
                  <div key={m.year} className="relative mb-7 last:mb-0">
                    <div className="absolute -left-6 top-1 w-4 h-4 rounded-full bg-blue-600 border-2 border-white shadow-sm" />
                    <span className="text-xs font-bold text-blue-600 uppercase tracking-widest block mb-1">
                      {m.year}
                    </span>
                    <p className="text-slate-600 text-sm">{m.event}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Offices */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2
              className="text-3xl sm:text-4xl font-extrabold text-slate-900"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Visit Our Offices
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SITE.offices.map((office) => (
              <div
                key={office.city}
                className="bg-white rounded-3xl p-7 border border-slate-100 shadow-sm hover:shadow-md transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center mb-5">
                  <MapPin size={18} className="text-blue-600" />
                </div>
                <h3
                  className="font-bold text-lg text-slate-900 mb-2"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {office.city}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-3">
                  {office.address}
                </p>
                <p className="text-sm text-blue-700 font-medium mb-4">
                  <Phone size={13} className="inline mr-1" />
                  {office.phone}
                </p>
                <a
                  href={office.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-blue-600 font-semibold hover:text-blue-800 flex items-center gap-1"
                >
                  Get Directions <ArrowRight size={13} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20 text-white text-center"
        style={{
          background: "linear-gradient(135deg, #1d4ed8 0%, #7c3aed 100%)",
        }}
      >
        <div className="max-w-3xl mx-auto px-6">
          <h2
            className="text-3xl sm:text-4xl font-extrabold mb-5"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Let Our Expertise Work for You
          </h2>
          <p className="text-blue-100 text-lg mb-8">
            Book your free consultation today and take the first step towards
            your global journey.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-700 font-bold rounded-2xl hover:bg-blue-50 transition-all hover:scale-105"
          >
            Schedule Free Consultation <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
