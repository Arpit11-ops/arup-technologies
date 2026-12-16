import type { Metadata } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { satoshi } from "./fonts";
import { StructuredData } from "@/components/structured-data";
import { ConversionAnalytics } from "@/components/conversion-analytics";
import { assetPath, SITE_NAME, SITE_URL } from "@/lib/utils";
import "./globals.css";

const directionContract = `<!--
THESIS: Proof reaches the founder before a long service pitch, refusing the generic agency hero and delayed portfolio reveal.
OWN-WORLD: Bone-first hero, Onyx system panel, Ember route-line, sharp media ledgers, Satoshi display, and authentic work assets.
STORY: Understand the full-stack offer, see real Arup work, self-identify the bottleneck, then choose WhatsApp or the archive.
FIRST VIEWPORT: Large offer copy sits left, a dark capability-system panel sits right, and the work CTA is visible immediately.
FORM: Proof-First Founder Diagnostic; approved comp .impeccable/mocks/homepage-founder-diagnostic-a-proof-first.png.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, and DESIGN.md
-->`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Arup Technologies — AI-powered digital agency",
  applicationName: SITE_NAME,
  category: "technology",
  classification: "Digital agency and software development",
  creator: SITE_NAME,
  publisher: SITE_NAME,
  formatDetection: {
    telephone: false,
  },
  description:
    "Websites, digital marketing, SEO, software & app development, and AI + workflow automation. Ship faster. Grow smarter.",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Arup Technologies — AI-powered digital agency",
    description:
      "Websites, digital marketing, SEO, software & app development, and AI + workflow automation. Ship faster. Grow smarter.",
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_IN",
    images: [
      {
        url: `${SITE_URL}/generated/hero-systems.webp`,
        alt: "Arup capability study visualizing connected digital systems",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arup Technologies — AI-powered digital agency",
    description:
      "Websites, digital marketing, SEO, software & app development, and AI + workflow automation.",
    images: [`${SITE_URL}/generated/hero-systems.webp`],
  },
  manifest: assetPath("/manifest.webmanifest"),
  icons: {
    icon: [
      { url: assetPath("/favicon.ico"), sizes: "16x16 32x32 48x48" },
      { url: assetPath("/icon.svg"), type: "image/svg+xml" },
      {
        url: assetPath("/brand/icon-192.png"),
        sizes: "192x192",
        type: "image/png",
      },
      {
        url: assetPath("/brand/icon-512.png"),
        sizes: "512x512",
        type: "image/png",
      },
    ],
    apple: [
      {
        url: assetPath("/brand/apple-icon.png"),
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${satoshi.variable} h-full`}>
      <body className="min-h-full">
        <StructuredData
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Organization",
                "@id": `${SITE_URL}/#organization`,
                name: SITE_NAME,
                url: SITE_URL,
                logo: `${SITE_URL}/brand/logo-transparent.webp`,
                image: `${SITE_URL}/generated/hero-systems.webp`,
                email: "mailto:contact@aruptechnologies.com",
                telephone: "+91-8950621169",
                description:
                  "Independent digital studio working remotely with businesses worldwide on websites, marketing, SEO, software, apps, and workflow automation.",
                areaServed: "Worldwide",
                sameAs: [
                  "https://www.instagram.com/aruptechnologies/",
                  "https://www.threads.com/@aruptechnologies",
                  "https://x.com/ArupTechnologie",
                  "https://www.facebook.com/profile.php?id=61591892232915",
                ],
                serviceType: [
                  "Website and Shopify development",
                  "E-commerce marketplace listings",
                  "Digital marketing",
                  "Search engine optimization",
                  "Custom software development",
                  "Mobile app development",
                  "AI workflow automation",
                ],
                contactPoint: {
                  "@type": "ContactPoint",
                  contactType: "sales",
                  telephone: "+91-8950621169",
                  email: "contact@aruptechnologies.com",
                  availableLanguage: ["English", "Hindi"],
                },
              },
              {
                "@type": "WebSite",
                "@id": `${SITE_URL}/#website`,
                name: SITE_NAME,
                url: SITE_URL,
                publisher: { "@id": `${SITE_URL}/#organization` },
                inLanguage: "en-IN",
              },
            ],
          }}
        />
        <template
          data-impeccable-direction-contract
          dangerouslySetInnerHTML={{ __html: directionContract }}
        />
        {children}
        {process.env.NODE_ENV === "production" && <><GoogleAnalytics gaId="G-8Y19J6LX51" /><ConversionAnalytics /></>}
      </body>
    </html>
  );
}
