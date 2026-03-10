import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingButtons from "@/components/ui/FloatingCallButton";

export const metadata: Metadata = {
  metadataBase: new URL("https://aksharvisaimmigration.com"),
  title: {
    default:
      "Akshar Visa Immigration | Expert Visa & Immigration Consultants in India",
    template: "%s | Akshar Visa Immigration",
  },
  description:
    "Akshar Visa Immigration - India trusted immigration consultants since 2007. Expert guidance for study abroad, work visas, student visas, and immigration to Germany, Canada, UK, USA, and more.",
  keywords: [
    "visa consultants India",
    "immigration consultants Vadodara",
    "study abroad Germany",
    "study in Canada",
    "UK student visa",
    "work visa Germany",
    "Ausbildung Germany",
    "IELTS coaching",
    "German language",
    "akshar visa",
    "immigration Gujarat",
  ],
  authors: [{ name: "Akshar Visa Immigration" }],
  creator: "Akshar Visa Immigration",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://aksharvisaimmigration.com",
    siteName: "Akshar Visa Immigration",
    title: "Akshar Visa Immigration | Trusted Visa & Immigration Consultants",
    description:
      "Expert immigration consulting for studying, working, and living abroad. Serving clients across India since 2007.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Akshar Visa Immigration",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Akshar Visa Immigration | Trusted Visa & Immigration Consultants",
    description:
      "Expert immigration consulting for studying, working, and living abroad. Serving clients across India since 2007.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Akshar Visa Immigration",
    description:
      "India's trusted immigration consultants since 2007, helping students and professionals realise their dreams of studying, working, and living abroad.",
    url: "https://aksharvisaimmigration.com",
    telephone: "+918799142717",
    email: "info@aksharvisaimmigration.com",
    foundingDate: "2007",
    image: "https://aksharvisaimmigration.com/og-image.jpg",
    address: [
      {
        "@type": "PostalAddress",
        streetAddress:
          "GF18, Windsor Plaza, RC Dutt Road, Alkapuri",
        addressLocality: "Vadodara",
        addressRegion: "Gujarat",
        postalCode: "390007",
        addressCountry: "IN",
      },
      {
        "@type": "PostalAddress",
        streetAddress:
          "302-303, V Square Complex, Bhaikaka Statue Chokedi, Vallabh Vidhyanagar",
        addressLocality: "Anand",
        addressRegion: "Gujarat",
        postalCode: "388120",
        addressCountry: "IN",
      },
      {
        "@type": "PostalAddress",
        streetAddress:
          "302, 3rd Floor, Town Plaza, Bhakti Circle Road, Nr Raspan Arcade, Nikol",
        addressLocality: "Ahmedabad",
        addressRegion: "Gujarat",
        postalCode: "382350",
        addressCountry: "IN",
      },
    ],
    openingHours: ["Mo-Fr 10:00-19:00", "Sa 10:00-17:00"],
    sameAs: [
      "https://www.facebook.com/",
      "https://www.linkedin.com/",
      "https://www.twitter.com/",
      "https://www.youtube.com/",
    ],
    priceRange: "Free Consultation",
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
        <FloatingButtons />
      </body>
    </html>
  );
}
