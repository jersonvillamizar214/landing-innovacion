import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Differentiators } from "@/components/Differentiators";
import { Services } from "@/components/Services";
import { CaseStudies } from "@/components/CaseStudies";
import { Benefits } from "@/components/Benefits";
import { Projects } from "@/components/Projects";
import { Testimonials } from "@/components/Testimonials";
import { Partners } from "@/components/Partners";
import { CTAContact } from "@/components/CTAContact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Differentiators />
        <Services />
        <CaseStudies />
        <Benefits />
        <Projects />
        <Testimonials />
        <Partners />
        <CTAContact />
      </main>
      <Footer />
    </>
  );
}
