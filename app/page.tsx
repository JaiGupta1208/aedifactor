import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProblemSection from "@/components/ProblemSection";
import WhatWeBuild from "@/components/WhatWeBuild";
import WhoItsFor from "@/components/WhoItsFor";
import HowItWorks from "@/components/HowItWorks";
import QuoteAgent from "@/components/QuoteAgent";
import Testimonials from "@/components/Testimonials";
import Results from "@/components/Results";
import WhyAedifactor from "@/components/WhyAedifactor";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProblemSection />
        <WhatWeBuild />
        <WhoItsFor />
        <HowItWorks />
        <QuoteAgent />
        <Testimonials />
        <Results />
        <WhyAedifactor />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
