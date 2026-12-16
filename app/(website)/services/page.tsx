import Link from "next/link";
import { BUYER_GUIDES, buyerGuideHref } from "@/lib/buyer-guides";
import { siteMetadata } from "@/lib/site-metadata";
import { StudioCallActions, StudioDetails, StudioInnerHero } from "../studio-inner";
import { StudioAfterLaunch, StudioContact, StudioFaq, StudioServices } from "../studio-sections";

export const metadata = siteMetadata({ path: "/services/", title: "Web, Software & Digital Marketing Services | Arup Technologies", description: "Shopify, websites, custom software, apps, workflow automation, SEO and digital marketing for businesses worldwide." });

export default function StudioServicesPage() {
  return (
    <>
      <StudioInnerHero label="From the first brief to launch" title="Digital services for businesses." description="We work remotely with teams worldwide on Shopify and websites, marketplace listings, digital marketing, SEO, software, apps, and workflow automation.">
        <StudioCallActions />
      </StudioInnerHero>
      <StudioServices directory />
      <StudioDetails label="Resources" title="Plan the next step.">
        {BUYER_GUIDES.map(({ slug, title }) => <Link key={slug} href={buyerGuideHref(slug)}>{title}</Link>)}
        <Link href="/work/beosam/">See how we built Beosam’s Shopify store and supported marketplace listings</Link>
        <Link href="/ai-workflow-automation/">Read the workflow automation decision guide</Link>
      </StudioDetails>
      <StudioAfterLaunch />
      <StudioFaq />
      <StudioContact />
    </>
  );
}
