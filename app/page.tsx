import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { ProofRail } from "@/components/proof-rail";
import { Services } from "@/components/services";
import { SelectedWork } from "@/components/selected-work";
import { FounderDiagnostic } from "@/components/founder-diagnostic";
import { Process } from "@/components/process";
import { Why } from "@/components/why";
import { EmbeddedContact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { SmoothScroll } from "@/components/smooth-scroll";
import { StructuredData } from "@/components/structured-data";
import { SITE_URL } from "@/lib/utils";

// Testimonials intentionally omitted from v1. Placeholder proof undermines the
// trust arc the rest of the page builds. Re-add via `components/testimonials.tsx`
// in v1.1 once real quotes with real attribution are on hand.

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Nav />
      <main>
        <StructuredData
          data={{
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${SITE_URL}/#webpage`,
            url: `${SITE_URL}/`,
            name: "Arup Technologies — AI-powered digital agency",
            description:
              "Websites, digital marketing, SEO, software and app development, and AI + workflow automation.",
            isPartOf: { "@id": `${SITE_URL}/#website` },
            about: { "@id": `${SITE_URL}/#organization` },
            inLanguage: "en-IN",
          }}
        />
        <Hero />
        <ProofRail />
        <SelectedWork />
        <FounderDiagnostic />
        <Services />
        <Process />
        <Why />
        <EmbeddedContact />
      </main>
      <Footer />
    </>
  );
}
