import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { BLOG_POSTS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Blog — Immigration Insights, Tips & Study Abroad Guides",
  description:
    "Stay informed with Akshar Visa Immigration's blog. Expert articles on studying in Germany, Canada visa updates, German language tips, etiquette, and more.",
};

export default function BlogPage() {
  return (
    <>
      <section
        className="relative pt-40 pb-20 overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 55%, #1d4ed8 100%)",
        }}
      >
        <div className="relative max-w-4xl mx-auto px-6 text-center text-white">
          <h1
            className="text-4xl sm:text-5xl font-extrabold mb-6"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Immigration Insights &amp;{" "}
            <span className="text-yellow-400">Expert Guides</span>
          </h1>
          <p className="text-blue-100 text-xl">
            Practical tips, country guides, and visa updates from our expert
            immigration advisors.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none">
            <path d="M0 60L1440 60L1440 0C1200 40 800 55 400 30C200 15 60 5 0 10V60Z" fill="white" />
          </svg>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.id}
                className="group bg-slate-50 rounded-3xl overflow-hidden border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="h-44 bg-gradient-to-br from-blue-700 to-blue-900 flex items-center justify-center">
                  <span className="text-4xl opacity-40">✈️</span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs bg-blue-100 text-blue-700 px-2.5 py-1 rounded-full font-medium">
                      {post.category}
                    </span>
                    <span className="text-xs text-slate-400">{post.readTime}</span>
                  </div>
                  <h2
                    className="font-bold text-slate-900 mb-2 group-hover:text-blue-700 transition-colors"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    {post.title}
                  </h2>
                  <p className="text-slate-500 text-sm leading-relaxed mb-5">
                    {post.excerpt}
                  </p>
                  <Link
                    href={post.href}
                    className="flex items-center gap-1.5 text-blue-600 font-semibold text-sm"
                  >
                    Read More <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
