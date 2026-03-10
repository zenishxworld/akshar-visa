import type { Metadata } from "next";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import { SITE } from "@/lib/data";
import ContactForm from "@/components/ui/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us — Get a Free Consultation",
  description:
    "Contact Akshar Visa Immigration for a free consultation. Visit our offices in Vadodara, Anand, or Ahmedabad, or reach us by phone and email.",
  openGraph: {
    title: "Contact Akshar Visa Immigration",
    description:
      "Get expert visa & immigration advice. Free consultation available.",
  },
};

export default function ContactPage() {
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
            Get In Touch
          </span>
          <h1
            className="text-4xl sm:text-5xl font-extrabold mb-6"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Have Questions? We&apos;d Love to{" "}
            <span className="text-yellow-400">Hear From You</span>
          </h1>
          <p className="text-blue-100 text-xl max-w-2xl mx-auto">
            Reach out for a free consultation. Our expert advisors typically
            respond within a few hours.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none">
            <path d="M0 60L1440 60L1440 0C1200 40 800 55 400 30C200 15 60 5 0 10V60Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Contact section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact info */}
            <div className="lg:col-span-1 space-y-8">
              <div>
                <h2
                  className="text-2xl font-bold text-slate-900 mb-2"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  Contact Information
                </h2>
                <p className="text-slate-500 text-sm">
                  We&apos;re here to help you at every step of your immigration
                  journey.
                </p>
              </div>

              {/* Quick contact */}
              <div className="space-y-5">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center shrink-0">
                    <Phone size={16} className="text-blue-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 text-sm mb-1">
                      Phone
                    </p>
                    <a
                      href={`tel:${SITE.phone1.replace(/\s/g, "")}`}
                      className="text-sm text-blue-600 hover:text-blue-800 block"
                    >
                      {SITE.phone1}
                    </a>
                    <a
                      href={`tel:${SITE.phone2.replace(/\s/g, "")}`}
                      className="text-sm text-blue-600 hover:text-blue-800 block"
                    >
                      {SITE.phone2}
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center shrink-0">
                    <Mail size={16} className="text-blue-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 text-sm mb-1">
                      Email
                    </p>
                    <a
                      href={`mailto:${SITE.email}`}
                      className="text-sm text-blue-600 hover:text-blue-800"
                    >
                      {SITE.email}
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center shrink-0">
                    <Clock size={16} className="text-blue-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 text-sm mb-1">
                      Office Hours
                    </p>
                    <p className="text-sm text-slate-600">
                      {SITE.hours.weekdays}
                    </p>
                    <p className="text-sm text-slate-600">
                      {SITE.hours.saturday}
                    </p>
                  </div>
                </div>
              </div>

              {/* Offices */}
              <div>
                <h3
                  className="font-bold text-slate-900 mb-4"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  Our Offices
                </h3>
                <div className="space-y-5">
                  {SITE.offices.map((office) => (
                    <div key={office.city} className="flex gap-3">
                      <MapPin
                        size={16}
                        className="text-blue-500 shrink-0 mt-1"
                      />
                      <div>
                        <p className="font-semibold text-slate-800 text-sm">
                          {office.city}
                        </p>
                        <p className="text-xs text-slate-500 leading-relaxed">
                          {office.address}
                        </p>
                        <p className="text-xs text-slate-500">{office.phone}</p>
                        <a
                          href={office.mapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-blue-600 hover:text-blue-800 flex items-center gap-1 mt-1"
                        >
                          View on Map <ArrowRight size={12} />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact form */}
            <div className="lg:col-span-2">
              <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100">
                <div className="flex items-center gap-3 mb-7">
                  <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center">
                    <MessageCircle size={18} className="text-white" />
                  </div>
                  <div>
                    <h2
                      className="font-bold text-slate-900"
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                      Send Us a Message
                    </h2>
                    <p className="text-sm text-slate-500">
                      We typically respond within 2–4 business hours
                    </p>
                  </div>
                </div>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
