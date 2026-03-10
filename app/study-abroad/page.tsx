import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Study Abroad — Explore Your Destination",
  description:
    "Explore top study abroad destinations: Germany, Canada, UK, and more. Akshar Visa Immigration provides expert guidance for your international education journey.",
  openGraph: {
    title: "Study Abroad — Akshar Visa Immigration",
    description:
      "Find your perfect study abroad destination with expert visa and admissions guidance.",
  },
};

const destinations = [
  {
    name: "Study in Germany",
    flag: "🇩🇪",
    tagline: "World-Class Education, Zero Tuition Fees",
    description:
      "Germany offers tuition-free public university education, a booming job market, and a clear pathway to permanent residence.",
    highlights: ["Free tuition at public universities", "200+ English-taught programmes", "Strong PR pathway"],
    href: "/study-in-germany",
    gradient: "from-slate-800 to-slate-600",
    accent: "bg-yellow-400",
  },
  {
    name: "Study in Canada",
    flag: "🇨🇦",
    tagline: "Top Universities & Immigration Pathways",
    description:
      "Canada combines world-renowned universities with one of the most welcoming immigration systems — ideal for international students.",
    highlights: ["Post-Graduate Work Permit", "Path to PR via Express Entry", "Multicultural environment"],
    href: "/study-in-canada",
    gradient: "from-red-800 to-red-600",
    accent: "bg-white",
  },
  {
    name: "Study in UK",
    flag: "🇬🇧",
    tagline: "Prestige, Heritage & Global Recognition",
    description:
      "Home to Oxford, Cambridge, and 160+ globally ranked universities, the UK offers academic excellence and rich cultural experiences.",
    highlights: ["Graduate Route Work Visa (2 years)", "1-year master's programmes", "Global alumni networks"],
    href: "/study-in-uk",
    gradient: "from-purple-900 to-purple-700",
    accent: "bg-yellow-400",
  },
  {
    name: "Ausbildung in Germany",
    flag: "🇩🇪",
    tagline: "Earn While You Learn — Paid Vocational Training",
    description:
      "Germany's dual-study Ausbildung system combines practical workplace training with classroom education and a monthly salary.",
    highlights: ["€600–€1,200 monthly salary", "B1 German required", "PR after 2 years"],
    href: "/ausbildung",
    gradient: "from-green-900 to-green-700",
    accent: "bg-yellow-400",
  },
  {
    name: "Medical PG in Germany",
    flag: "🇩🇪",
    tagline: "World-Class Medical Training for MBBS Graduates",
    description:
      "Germany's state-of-the-art hospitals offer MBBS graduates exceptional postgraduate specialisation with competitive salaries.",
    highlights: ["€3,500+ monthly salary", "High PR success rate", "Globally recognised qualification"],
    href: "/medical-pg-germany",
    gradient: "from-red-900 to-red-700",
    accent: "bg-yellow-400",
  },
];

export default function StudyAbroadPage() {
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
            International Education
          </span>
          <h1
            className="text-4xl sm:text-5xl font-extrabold mb-6"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Study Abroad —{" "}
            <span className="text-yellow-400">Choose Your Destination</span>
          </h1>
          <p className="text-blue-100 text-xl max-w-2xl mx-auto">
            Explore top study destinations and find the programme that aligns
            with your academic goals and career aspirations.
          </p>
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

      {/* Destinations */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="space-y-8">
            {destinations.map((d, i) => (
              <div
                key={d.name}
                className={`rounded-3xl overflow-hidden border border-slate-100 shadow-sm flex flex-col lg:flex-row ${
                  i % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Gradient banner */}
                <div
                  className={`bg-gradient-to-br ${d.gradient} p-10 lg:w-80 flex flex-col justify-center text-white shrink-0`}
                >
                  <span className="text-6xl mb-4 block">{d.flag}</span>
                  <h2
                    className="text-2xl font-extrabold mb-2"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    {d.name}
                  </h2>
                  <p className="text-white/70 text-sm">{d.tagline}</p>
                </div>
                {/* Content */}
                <div className="p-8 flex-1 flex flex-col justify-center">
                  <p className="text-slate-600 mb-5">{d.description}</p>
                  <ul className="space-y-2 mb-6">
                    {d.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2 text-sm text-slate-700">
                        <span className="w-2 h-2 rounded-full bg-blue-500 shrink-0" />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={d.href}
                    className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-800 transition-colors"
                  >
                    Learn More <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            ))}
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
            Not Sure Which Destination Is Right for You?
          </h2>
          <p className="text-blue-100 mb-8">
            Our expert advisors will assess your profile and recommend the best
            study destination for your goals and budget.
          </p>
          <Link
            href="/contact"
            className="px-8 py-4 bg-yellow-400 text-slate-900 rounded-2xl font-bold hover:bg-yellow-300 transition-colors inline-flex items-center gap-2"
          >
            Get Free Counselling <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
