import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use for Akshar Visa Immigration.",
};

export default function TermsPage() {
  return (
    <section className="pt-40 pb-20 bg-white min-h-screen">
      <div className="max-w-3xl mx-auto px-6">
        <h1
          className="text-4xl font-extrabold text-slate-900 mb-8"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          Terms of Use
        </h1>
        <div className="prose prose-slate max-w-none text-slate-600 space-y-6 text-sm leading-relaxed">
          <p>
            <strong>Last Updated:</strong> January 2024
          </p>
          <p>
            By accessing and using the Akshar Visa Immigration website, you
            agree to comply with and be bound by the following terms and
            conditions.
          </p>
          <h2 className="text-xl font-bold text-slate-900 mt-8">Use of Website</h2>
          <p>
            The content on this website is provided for general information
            purposes. It does not constitute legal immigration advice. Always
            consult with a qualified immigration professional for advice
            specific to your circumstances.
          </p>
          <h2 className="text-xl font-bold text-slate-900 mt-8">Intellectual Property</h2>
          <p>
            All content, logos, and materials on this website are the property
            of Akshar Visa Immigration and are protected by applicable
            intellectual property laws.
          </p>
          <h2 className="text-xl font-bold text-slate-900 mt-8">Limitation of Liability</h2>
          <p>
            Akshar Visa Immigration shall not be liable for any direct,
            indirect, incidental, or consequential damages arising from the
            use of our website or services.
          </p>
          <h2 className="text-xl font-bold text-slate-900 mt-8">Contact</h2>
          <p>
            For any queries regarding these terms, please contact{" "}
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
