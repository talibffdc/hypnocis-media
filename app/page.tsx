import { Container } from "@/components/common/Container";
import { SmoothScroll } from "@/components/common/SmoothScroll";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { ClientLogos } from "@/components/sections/ClientLogos";
import { Results } from "@/components/sections/Results";
import { Services } from "@/components/sections/Services";
import { WhyUs } from "@/components/sections/WhyUs";
import { Process } from "@/components/sections/Process";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { Industries } from "@/components/sections/Industries";
import { FreeAudit } from "@/components/sections/FreeAudit";
import { AiMarketing } from "@/components/sections/AiMarketing";
import { FreeTools } from "@/components/sections/FreeTools";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { Blog } from "@/components/sections/Blog";
import { Faq } from "@/components/sections/Faq";
import { WhatsAppBanner } from "@/components/sections/WhatsAppBanner";
import { FinalCta } from "@/components/sections/FinalCta";
import { Footer } from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#F5F9FF]">
      {/* Skip to main content link for keyboard & screen reader accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-5 focus:py-3 focus:bg-[#0F2342] focus:text-white focus:rounded-full focus:shadow-xl focus:font-bold focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
      >
        Skip to main content
      </a>

      {/* Smooth scroll engine */}
      <SmoothScroll />

      {/* Ambient background glow orbs matching design reference */}
      <div
        className="pointer-events-none absolute -top-[180px] -right-[120px] w-[760px] h-[760px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(20, 184, 166, 0.26), transparent 66%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-[80px] -left-[220px] w-[700px] h-[700px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(37, 99, 235, 0.18), transparent 66%)",
        }}
        aria-hidden="true"
      />

      {/* Main Content Layout */}
      <Container>
        <Navbar />
        <div id="main-content" tabIndex={-1} className="outline-none">
          <Hero />
          <ClientLogos />
          <Results />
          <Services />
          <WhyUs />
          <Process />
          <CaseStudies />
          <Industries />
          <FreeAudit />
          <AiMarketing />
          <FreeTools />
          <AboutPreview />
          <Blog />
          <Faq />
          <WhatsAppBanner />
          <FinalCta />
        </div>
        <Footer />
      </Container>
    </main>
  );
}
