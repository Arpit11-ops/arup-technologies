import type { Metadata } from "next";
import { satoshi } from "./fonts";
import { assetPath } from "@/lib/utils";
import "./globals.css";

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
      <body className="min-h-full">{children}</body>
    </html>
  );
}
