import type { Metadata } from "next";
import { Nav } from "@/components/nav";
import { StandaloneContact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { SmoothScroll } from "@/components/smooth-scroll";
import { StructuredData } from "@/components/structured-data";
import { SITE_URL } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact | Arup Technologies",
  description: "Tell Arup Technologies what you are building, fixing, or trying to grow.",
  alternates: {
    canonical: "/contact/",
  },
  openGraph: {
    title: "Contact | Arup Technologies",
    description: "Tell Arup Technologies what you are building, fixing, or trying to grow.",
    url: `${SITE_URL}/contact/`,
    type: "website",
    images: [{ url: "/generated/hero-systems.webp", alt: "Arup connected digital systems capability study" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact | Arup Technologies",
    description: "Tell Arup Technologies what you are building, fixing, or trying to grow.",
    images: ["/generated/hero-systems.webp"],
  },
};

export default function ContactPage() {
  return (
    <>
      <SmoothScroll />
      <Nav />
      <main>
        <StructuredData
          data={{
            "@context": "https://schema.org",
            "@type": "ContactPage",
            "@id": `${SITE_URL}/contact/#webpage`,
            url: `${SITE_URL}/contact/`,
            name: "Contact | Arup Technologies",
            description: metadata.description,
            isPartOf: { "@id": `${SITE_URL}/#website` },
            about: { "@id": `${SITE_URL}/#organization` },
            inLanguage: "en-IN",
          }}
        />
        <StandaloneContact />
      </main>
      <Footer />
    </>
  );
}
