import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StructuredData } from "@/components/structured-data";
import { BUYER_GUIDES, buyerGuideHref } from "@/lib/buyer-guides";
import { SERVICES } from "@/lib/services";
import { breadcrumbData, siteMetadata } from "@/lib/site-metadata";
import { SITE_URL } from "@/lib/utils";
import { StudioDetails, StudioInnerHero } from "../../studio-inner";
import { StudioContact } from "../../studio-sections";
import { studioServiceHref } from "../../studio-links";
import studio from "../../studio.module.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => BUYER_GUIDES.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = BUYER_GUIDES.find((item) => item.slug === slug);
  return guide ? siteMetadata({ path: buyerGuideHref(slug), title: `${guide.title} | Arup Technologies`, description: guide.description }) : {};
}

export default async function BuyerGuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = BUYER_GUIDES.find((item) => item.slug === slug);
  const service = SERVICES.find((item) => item.slug === guide?.serviceSlug);
  if (!guide || !service) notFound();

  const path = buyerGuideHref(slug);
  const servicePath = studioServiceHref(service.slug);

  return (
    <>
      <StructuredData data={breadcrumbData([{ name: "Services", path: "/services/" }, { name: service.name, path: servicePath }, { name: guide.title, path }])} />
      <StructuredData data={{ "@context": "https://schema.org", "@type": "Article", headline: guide.title, description: guide.description, mainEntityOfPage: `${SITE_URL}${path}`, author: { "@id": `${SITE_URL}/#organization` }, publisher: { "@id": `${SITE_URL}/#organization` } }} />
      <StudioInnerHero label="Commerce guide" title={guide.title} description={guide.description}>
        <Link href={servicePath} className={studio.textLink}>{guide.serviceLabel}</Link>
        <Link href={guide.proofHref} className={studio.textLink}>{guide.proofLabel}</Link>
      </StudioInnerHero>
      {guide.sections.map(({ title, items }) => (
        <StudioDetails key={title} label="Checklist" title={title}>
          <ol>{items.map((item) => <li key={item}>{item}</li>)}</ol>
        </StudioDetails>
      ))}
      <StudioDetails label="Official documentation" title="Check the current platform requirements">
        {guide.sources.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
      </StudioDetails>
      <StudioContact service={service} offer={guide.offer} />
    </>
  );
}
