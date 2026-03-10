import Hero from "@/components/sections/Hero";
import ServicesSection from "@/components/sections/ServicesSection";
import CountriesSection from "@/components/sections/CountriesSection";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import ProcessSection from "@/components/sections/ProcessSection";
import CoachingSection from "@/components/sections/CoachingSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import FAQSection from "@/components/sections/FAQSection";
import BlogSection from "@/components/sections/BlogSection";
import CTASection from "@/components/sections/CTASection";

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
