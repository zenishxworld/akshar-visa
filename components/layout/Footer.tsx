import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Facebook,
  Linkedin,
  Twitter,
  Youtube,
} from "lucide-react";
import { SITE, NAV_LINKS, VISA_SERVICES } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white">
      {/* CTA strip */}
      <div className="bg-blue-700">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Ready to Start Your Global Journey?
            </h2>
            <p className="text-blue-100 mt-1">
              Get a free consultation with our expert immigration advisors today.
            </p>
          </div>
          <div className="flex gap-3 shrink-0">
            <Link
              href="/contact"
              className="px-6 py-3 bg-white text-blue-700 font-bold rounded-xl hover:bg-blue-50 transition-colors"
            >
              Free Consultation
            </Link>
            <a
              href={`tel:${SITE.phone1.replace(/\s/g, "")}`}
              className="px-6 py-3 border-2 border-white text-white font-bold rounded-xl hover:bg-white/10 transition-colors"
            >
              Call Us Now
            </a>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-extrabold text-lg">A</span>
              </div>
              <div>
                <span className="font-extrabold text-lg leading-tight block" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Akshar Visa
                </span>
                <span className="text-blue-400 text-xs block">Immigration</span>
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              {SITE.description}
            </p>
            <div className="flex gap-3">
              {[
                { href: SITE.social.facebook, Icon: Facebook, label: "Facebook" },
                { href: SITE.social.linkedin, Icon: Linkedin, label: "LinkedIn" },
                { href: SITE.social.twitter, Icon: Twitter, label: "Twitter" },
                { href: SITE.social.youtube, Icon: Youtube, label: "YouTube" },
              ].map(({ href, Icon, label }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow us on ${label}`}
                  className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-blue-600 flex items-center justify-center text-slate-400 hover:text-white transition-all"
                >
                  <Icon size={15} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <nav aria-label="Footer services">
            <h3 className="font-bold text-sm uppercase tracking-widest text-blue-400 mb-5">
              Our Services
            </h3>
            <ul className="space-y-2.5">
              {VISA_SERVICES.map((s) => (
                <li key={s.id}>
                  <Link
                    href={s.href}
                    className="text-slate-400 hover:text-white text-sm transition-colors hover:translate-x-1 inline-block"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Quick links */}
          <nav aria-label="Footer quick links">
            <h3 className="font-bold text-sm uppercase tracking-widest text-blue-400 mb-5">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-slate-400 hover:text-white text-sm transition-colors hover:translate-x-1 inline-block"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/sitemap.xml" className="text-slate-400 hover:text-white text-sm transition-colors hover:translate-x-1 inline-block">
                  Sitemap
                </Link>
              </li>
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-widest text-blue-400 mb-5">
              Get In Touch
            </h3>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <Phone size={16} className="text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-sm text-slate-400">
                  <a href={`tel:${SITE.phone1.replace(/\s/g, "")}`} className="hover:text-white transition-colors block">
                    {SITE.phone1}
                  </a>
                  <a href={`tel:${SITE.phone2.replace(/\s/g, "")}`} className="hover:text-white transition-colors block">
                    {SITE.phone2}
                  </a>
                </div>
              </li>
              <li className="flex gap-3">
                <Mail size={16} className="text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-sm text-slate-400 hover:text-white transition-colors"
                >
                  {SITE.email}
                </a>
              </li>
              <li className="flex gap-3">
                <MapPin size={16} className="text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-sm text-slate-400 space-y-1">
                  {SITE.offices.map((o) => (
                    <a
                      key={o.city}
                      href={o.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors block"
                    >
                      {o.city} Office
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex gap-3">
                <Clock size={16} className="text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-sm text-slate-400">
                  <p>{SITE.hours.weekdays}</p>
                  <p>{SITE.hours.saturday}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-500">
          <p>© {year} {SITE.name}. All Rights Reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-of-use" className="hover:text-white transition-colors">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
