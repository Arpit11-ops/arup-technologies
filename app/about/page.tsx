import type { Metadata } from "next";
import { Nav } from "@/components/nav";
import { AboutContent } from "@/components/about-content";
import { EmbeddedContact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { SmoothScroll } from "@/components/smooth-scroll";
import { StructuredData } from "@/components/structured-data";
import { SITE_URL } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About | Arup Technologies",
  description: "A hands-on digital partner for founders and growing teams across India.",
  alternates: {
    canonical: "/about/",
  },
  openGraph: {
    title: "About | Arup Technologies",
    description: "A hands-on digital partner for founders and growing teams across India.",
    url: `${SITE_URL}/about/`,
    type: "website",
    images: [{ url: "/generated/device-system.webp", alt: "Arup digital product capability study across devices" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About | Arup Technologies",
    description: "A hands-on digital partner for founders and growing teams across India.",
    images: ["/generated/device-system.webp"],
  },
};

export default function AboutPage() {
  return (
    <>
      <SmoothScroll />
      <Nav />
      <main>
        <StructuredData
          data={{
            "@context": "https://schema.org",
            "@type": "AboutPage",
            "@id": `${SITE_URL}/about/#webpage`,
            url: `${SITE_URL}/about/`,
            name: "About | Arup Technologies",
            description: metadata.description,
            isPartOf: { "@id": `${SITE_URL}/#website` },
            about: { "@id": `${SITE_URL}/#organization` },
            inLanguage: "en-IN",
          }}
        />
        <AboutContent />
        <EmbeddedContact />
      </main>
      <Footer />
    </>
  );
}
