import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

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
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
