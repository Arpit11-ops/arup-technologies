import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/utils";

export const dynamic = "force-static";

const routes = [
  "/",
  "/services/",
  "/work/",
  "/how-we-work/",
  "/about/",
  "/contact/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    changeFrequency: "monthly",
    priority: route === "/" ? 1 : 0.7,
  }));
}
