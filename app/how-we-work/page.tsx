import type { Metadata } from "next";
import { Nav } from "@/components/nav";
import { HowWeWorkContent } from "@/components/how-we-work-content";
import { EmbeddedContact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { SmoothScroll } from "@/components/smooth-scroll";
import { StructuredData } from "@/components/structured-data";
import { SITE_URL } from "@/lib/utils";

export const metadata: Metadata = {
  title: "How We Work | Arup Technologies",
  description:
    "Discover how Arup Technologies turns a messy brief into shipped, measurable work through one clear operating rhythm.",
  alternates: {
    canonical: "/how-we-work/",
  },
  openGraph: {
    title: "How We Work | Arup Technologies",
    description:
      "Discover how Arup Technologies turns a messy brief into shipped, measurable work through one clear operating rhythm.",
    url: `${SITE_URL}/how-we-work/`,
    type: "website",
    images: [{ url: "/generated/hero-systems.webp", alt: "Arup connected digital systems capability study" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "How We Work | Arup Technologies",
    description:
      "Discover how Arup Technologies turns a messy brief into shipped, measurable work through one clear operating rhythm.",
    images: ["/generated/hero-systems.webp"],
  },
};

export default function HowWeWorkPage() {
  return (
    <>
      <SmoothScroll />
      <Nav />
      <main>
        <StructuredData
          data={{
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${SITE_URL}/how-we-work/#webpage`,
            url: `${SITE_URL}/how-we-work/`,
            name: "How We Work | Arup Technologies",
            description: metadata.description,
            isPartOf: { "@id": `${SITE_URL}/#website` },
            about: { "@id": `${SITE_URL}/#organization` },
            inLanguage: "en-IN",
          }}
        />
        <HowWeWorkContent />
        <EmbeddedContact />
      </main>
      <Footer />
    </>
  );
}
