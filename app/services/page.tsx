import type { Metadata } from "next";
import { Nav } from "@/components/nav";
import { ServicesHero } from "@/components/services-hero";
import { ServicesCylinder } from "@/components/services-cylinder";
import { ServicesTransition } from "@/components/services-transition";
import { EmbeddedContact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { SmoothScroll } from "@/components/smooth-scroll";
import { StructuredData } from "@/components/structured-data";
import { SERVICES } from "@/lib/services";
import { SITE_URL } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services — Arup Technologies",
  description:
    "Websites, digital marketing, SEO, software and app development, and AI + workflow automation. Six services, one team, one honest process.",
  alternates: {
    canonical: "/services/",
  },
  openGraph: {
    title: "Services — Arup Technologies",
    description:
      "Websites, digital marketing, SEO, software and app development, and AI + workflow automation.",
    url: `${SITE_URL}/services/`,
    type: "website",
    images: [{ url: "/generated/capability-wall.webp", alt: "Six connected Arup digital capabilities" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Services — Arup Technologies",
    description:
      "Websites, digital marketing, SEO, software and app development, and AI + workflow automation.",
    images: ["/generated/capability-wall.webp"],
  },
};

export default function ServicesPage() {
  return (
    <>
      <SmoothScroll />
      <Nav />
      <main>
        <StructuredData
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "CollectionPage",
                "@id": `${SITE_URL}/services/#webpage`,
                url: `${SITE_URL}/services/`,
                name: "Services — Arup Technologies",
                description: metadata.description,
                isPartOf: { "@id": `${SITE_URL}/#website` },
                about: { "@id": `${SITE_URL}/#organization` },
                inLanguage: "en-IN",
              },
              {
                "@type": "ItemList",
                "@id": `${SITE_URL}/services/#service-list`,
                itemListElement: SERVICES.map((service, index) => ({
                  "@type": "ListItem",
                  position: index + 1,
                  item: {
                    "@type": "Service",
                    name: service.name,
                    description: service.long,
                    provider: { "@id": `${SITE_URL}/#organization` },
                    url: `${SITE_URL}/services/#${service.slug}`,
                    areaServed: "India",
                  },
                })),
              },
            ],
          }}
        />
        <ServicesHero />
        <ServicesCylinder />
        <ServicesTransition />
        <EmbeddedContact />
      </main>
      <Footer />
    </>
  );
}
