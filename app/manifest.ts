import type { MetadataRoute } from "next";
import { assetPath } from "@/lib/utils";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Arup Technologies",
    short_name: "Arup",
    description:
      "AI-powered digital agency for websites, marketing, software, apps, and automation.",
    start_url: assetPath("/"),
    display: "standalone",
    background_color: "#F5F1EB",
    theme_color: "#0A0A0A",
    icons: [
      {
        src: assetPath("/brand/icon-192.png"),
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: assetPath("/brand/icon-512.png"),
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
