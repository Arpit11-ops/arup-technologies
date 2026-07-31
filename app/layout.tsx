import type { Metadata } from "next";
import { satoshi } from "./fonts";
import { assetPath } from "@/lib/utils";
import "./globals.css";

const directionContract = `<!--
THESIS: Selected proof should feel like one continuous route through distinct real outcomes, not a portfolio grid.
OWN-WORLD: Onyx, Bone, Ember, sharp geometry, real project imagery, and the existing route signal form one authored world.
STORY: Move from public websites to commerce stewardship, product systems, and grouped campaign production.
FIRST VIEWPORT: State the proof, show the strongest live website, and invite entry into the route.
FORM: Project Relay; ordered-list position 5; real seed key e8e54f33.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, and DESIGN.md
-->`;

export const metadata: Metadata = {
  title: "Arup Technologies — AI-powered digital agency",
  description:
    "Websites, digital marketing, SEO, software & app development, and AI + workflow automation. Ship faster. Grow smarter.",
  openGraph: {
    title: "Arup Technologies",
    description: "AI-powered digital agency.",
    type: "website",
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
        <template
          data-impeccable-direction-contract
          dangerouslySetInnerHTML={{ __html: directionContract }}
        />
        {children}
      </body>
    </html>
  );
}
