import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for Akshar Visa Immigration.",
};

export default function PrivacyPolicyPage() {
  return (
    <section className="pt-40 pb-20 bg-white min-h-screen">
      <div className="max-w-3xl mx-auto px-6">
        <h1
          className="text-4xl font-extrabold text-slate-900 mb-8"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          Privacy Policy
        </h1>
        <div className="prose prose-slate max-w-none text-slate-600 space-y-6 text-sm leading-relaxed">
          <p>
            <strong>Last Updated:</strong> January 2024
          </p>
          <p>
            Akshar Visa Immigration (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or
            &ldquo;our&rdquo;) is committed to protecting your personal
            information. This Privacy Policy explains how we collect, use, and
            safeguard your data when you use our website and services.
          </p>
          <h2 className="text-xl font-bold text-slate-900 mt-8">Information We Collect</h2>
          <p>
            We collect information you voluntarily provide, including your name,
            email address, phone number, and details about your immigration
            enquiry. We also collect standard web analytics data (IP address,
            browser type, pages visited) to improve our website.
          </p>
          <h2 className="text-xl font-bold text-slate-900 mt-8">How We Use Your Information</h2>
          <p>
            We use your information to respond to enquiries, provide
            immigration consulting services, send relevant updates (with your
            consent), and improve our services.
          </p>
          <h2 className="text-xl font-bold text-slate-900 mt-8">Data Security</h2>
          <p>
            We implement industry-standard security measures to protect your
            personal data. We do not sell, rent, or share your personal
            information with third parties for marketing purposes.
          </p>
          <h2 className="text-xl font-bold text-slate-900 mt-8">Contact</h2>
          <p>
            For any privacy-related queries, please contact us at{" "}
            <a href="mailto:info@aksharvisaimmigration.com" className="text-blue-600 hover:underline">
              info@aksharvisaimmigration.com
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
