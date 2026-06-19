import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { Hero } from "@/components/landing/Hero";
import { ToolSection } from "@/components/landing/ToolSection";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Stats } from "@/components/landing/Stats";
import { FAQ } from "@/components/landing/FAQ";
import { CTASection } from "@/components/landing/CTASection";
import {
  ProkerMockup,
  DesaMockup,
  PosterMockup,
  SertifikatMockup,
} from "@/components/landing/ToolMockups";
import { TOOLS } from "@/lib/tools";

const mockupMap: Record<string, React.ReactNode> = {
  "proker-generator": <ProkerMockup />,
  "desa-profile": <DesaMockup />,
  "poster-generator": <PosterMockup />,
  "sertifikat-bulk": <SertifikatMockup />,
};

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <div id="tools" />
        {TOOLS.map((tool, i) => (
          <ToolSection
            key={tool.slug}
            slug={tool.slug}
            reverse={i % 2 === 1}
            mockup={mockupMap[tool.slug]}
          />
        ))}
        <HowItWorks />
        <Stats />
        <FAQ />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
