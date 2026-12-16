import { siteMetadata } from "@/lib/site-metadata";
import { StudioInnerHero } from "../studio-inner";
import { StudioWork } from "../studio-work";
import { StudioContact } from "../studio-sections";

export const metadata = siteMetadata({ path: "/work/", title: "Selected work & case studies | Arup Technologies", description: "Browse Arup’s websites, Shopify, marketplace, software and campaign projects." });

export default function StudioWorkPage() {
  return (
    <>
      <StudioInnerHero label="Project archive" title="Explore the work." description="See what Arup designed and built across commerce, websites, SaaS, operations and marketing." />
      <StudioWork archive />
      <StudioContact />
    </>
  );
}
