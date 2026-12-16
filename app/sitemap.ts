import type { MetadataRoute } from "next";
import { BUYER_GUIDES, buyerGuideHref } from "@/lib/buyer-guides";
import { HOSTING_PATH } from "@/lib/hosting";
import { SITE_URL } from "@/lib/utils";
import { SERVICES } from "@/lib/services";
import { WORK_PROJECTS } from "@/lib/work";

export const dynamic = "force-static";

const routes = [
  "/",
  "/services/",
  ...SERVICES.map(({ slug }) => `/services/${slug}/`),
  HOSTING_PATH,
  "/ai-workflow-automation/",
  ...BUYER_GUIDES.map(({ slug }) => buyerGuideHref(slug)),
  "/work/",
  ...WORK_PROJECTS.map(({ slug }) => `/work/${slug}/`),
  "/how-we-work/",
  "/about/",
  "/contact/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({ url: `${SITE_URL}${route}` }));
}
