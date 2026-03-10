import dynamic from "next/dynamic";
import Hero from "@/components/sections/Hero";
import ServicesSection from "@/components/sections/ServicesSection";

// Lazy-load below-fold sections for faster initial page load
const CountriesSection = dynamic(() => import("@/components/sections/CountriesSection"));
const WhyChooseUs = dynamic(() => import("@/components/sections/WhyChooseUs"));
const ProcessSection = dynamic(() => import("@/components/sections/ProcessSection"));
const CoachingSection = dynamic(() => import("@/components/sections/CoachingSection"));
const TestimonialsSection = dynamic(() => import("@/components/sections/TestimonialsSection"));
const FAQSection = dynamic(() => import("@/components/sections/FAQSection"));
const BlogSection = dynamic(() => import("@/components/sections/BlogSection"));
const CTASection = dynamic(() => import("@/components/sections/CTASection"));

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesSection />
      <CountriesSection />
      <WhyChooseUs />
      <ProcessSection />
      <CoachingSection />
      <TestimonialsSection />
      <FAQSection />
      <BlogSection />
      <CTASection />
    </>
  );
}
