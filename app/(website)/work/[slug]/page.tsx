import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BEOSAM_AJIO_URL, WORK_PROJECTS } from "@/lib/work";
import { breadcrumbData, siteMetadata } from "@/lib/site-metadata";
import { SITE_URL } from "@/lib/utils";
import { StructuredData } from "@/components/structured-data";
import { StudioDetailMedia, StudioDetails, StudioInnerHero } from "../../studio-inner";
import { StudioContact } from "../../studio-sections";
import { studioHref, studioProjectHref, studioServiceHref } from "../../studio-links";
import styles from "../../studio-inner.module.css";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => WORK_PROJECTS.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = WORK_PROJECTS.find((item) => item.slug === slug);
  return project ? siteMetadata({ path: studioProjectHref(slug), title: slug === "beosam" ? "Beosam Shopify & Marketplace Case Study | Arup Technologies" : `${project.name} | Arup Technologies`, description: project.summary, image: project.media[0] }) : {};
}

export default async function StudioProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = WORK_PROJECTS.find((item) => item.slug === slug);
  if (!project) notFound();
  const [cover, ...more] = project.media;

  return (
    <>
      <StructuredData data={breadcrumbData([{ name: "Work", path: "/work/" }, { name: project.name, path: studioProjectHref(slug) }])} />
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          "@id": `${SITE_URL}${studioProjectHref(slug)}#project`,
          name: project.name,
          description: project.summary,
          abstract: project.role,
          genre: project.category,
          keywords: project.services.join(", "),
          url: `${SITE_URL}${studioProjectHref(slug)}`,
          image: project.media.map(({ src }) => `${SITE_URL}${src}`),
          creator: { "@id": `${SITE_URL}/#organization` },
          ...(project.liveHref && { sameAs: project.liveHref }),
        }}
      />
      <StudioInnerHero label={project.category} title={project.name} description={project.summary}>
        <Link href={studioHref("work")}>Back to work</Link>
        {project.liveHref && <a href={project.liveHref} target="_blank" rel="noopener noreferrer">View live project ↗</a>}
      </StudioInnerHero>
      <StudioDetailMedia src={cover.src} alt={cover.alt} portrait={cover.fit === "contain"} />
      <StudioDetails label="Scope" title="Arup’s role.">
        <p>{project.role}</p>
        <ul>{project.services.map((service) => <li key={service}>{service}</li>)}</ul>
      </StudioDetails>
      {slug === "beosam" && (
        <>
          <StudioDetails label="Delivery" title="A custom Shopify storefront.">
            <p>Arup shaped the five shopping collections, built the theme across product, collection and search pages, and added filters, quick add and size charts.</p>
            <p>Before launch, we audited 76 products and tested the storefront on mobile and desktop with the existing Shiprocket and Fastrr checkout integrations.</p>
            <Link href={studioServiceHref("websites")}>Explore Shopify development</Link>
          </StudioDetails>
          <StudioDetails id="marketplace-listings" label="Commerce operations" title="From Shopify to marketplace listings.">
            <p>Arup worked on the storefront and product catalogue, including SKU and colour checks and marketplace listing submissions.</p>
            <a href={BEOSAM_AJIO_URL} target="_blank" rel="noopener noreferrer">View Beosam on AJIO ↗</a>
            <Link href={studioServiceHref("marketplace-listings")}>Explore marketplace listing services</Link>
          </StudioDetails>
        </>
      )}
      {slug === "content-studio" && <StudioDetails label="Further reading" title="Plan a workflow like this.">
        <Link href={studioServiceHref("ai")}>AI workflow automation services</Link>
        <Link href="/ai-workflow-automation/">Guide to choosing what to automate</Link>
      </StudioDetails>}
      {(slug === "hrms" || slug === "employee-management-system") && <StudioDetails label="Related service" title="Build a tool for your team.">
        <Link href={studioServiceHref("software")}>Custom software and internal tools</Link>
      </StudioDetails>}
      {more.length > 0 && <div className={styles.alternateMedia}>{more.map((item) => <StudioDetailMedia key={item.src} src={item.src} alt={item.alt} portrait={item.fit === "contain"} />)}</div>}
      <StudioContact />
    </>
  );
}
