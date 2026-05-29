import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/hero";
import { Capabilities } from "@/components/Capabilities";
import { AILabs } from "@/components/AILabs";
import { Partners } from "@/components/Partners";
import { Certifications } from "@/components/Certifications";
import { LiveAnalytics } from "@/components/LiveAnalytics";
import { CaseStudies } from "@/components/CaseStudies";
import { Team } from "@/components/Team";
import { CTAContact } from "@/components/CTAContact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Capabilities />
        <AILabs />
        <Partners />
        <Certifications />
        <LiveAnalytics />
        <CaseStudies />
        <Team />
        <CTAContact />
      </main>
      <Footer />
    </>
  );
}
