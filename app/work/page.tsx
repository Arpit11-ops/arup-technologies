import type { Metadata } from "next";
import { Nav } from "@/components/nav";
import { WorkContent } from "@/components/work-content";
import { Footer } from "@/components/footer";
import { SmoothScroll } from "@/components/smooth-scroll";
import { StructuredData } from "@/components/structured-data";
import { SITE_URL } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Work | Arup Technologies",
  description:
    "Explore 13 website, software, Shopify operations, and campaign projects by Arup Technologies.",
  alternates: {
    canonical: "/work/",
  },
  openGraph: {
    title: "Work | Arup Technologies",
    description:
      "Explore website, software, Shopify operations, and campaign projects by Arup Technologies.",
    url: `${SITE_URL}/work/`,
    type: "website",
    images: [{ url: "/work/hrms-dashboard-sanitized.webp", alt: "Human Resource Management System dashboard designed by Arup" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Work | Arup Technologies",
    description:
      "Explore website, software, Shopify operations, and campaign projects by Arup Technologies.",
    images: ["/work/hrms-dashboard-sanitized.webp"],
  },
};

export default function WorkPage() {
  return (
    <>
      <SmoothScroll />
      <Nav />
      <main>
        <StructuredData
          data={{
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "@id": `${SITE_URL}/work/#webpage`,
            url: `${SITE_URL}/work/`,
            name: "Work | Arup Technologies",
            description: metadata.description,
            isPartOf: { "@id": `${SITE_URL}/#website` },
            about: { "@id": `${SITE_URL}/#organization` },
            inLanguage: "en-IN",
          }}
        />
        <WorkContent />
      </main>
      <Footer />
    </>
  );
}
