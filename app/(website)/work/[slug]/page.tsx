import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { WORK_PROJECTS } from "@/lib/work";
import { breadcrumbData, faqPageData, siteMetadata } from "@/lib/site-metadata";
import { SITE_URL } from "@/lib/utils";
import { StructuredData } from "@/components/structured-data";
import { StudioDetailMedia, StudioDetails, StudioInnerHero } from "../../studio-inner";
import { StudioContact } from "../../studio-sections";
import { studioHref, studioProjectHref, studioServiceHref } from "../../studio-links";
import styles from "../../studio-inner.module.css";
import { CASE_STUDIES } from "./case-studies";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => WORK_PROJECTS.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = WORK_PROJECTS.find((item) => item.slug === slug);
  if (!project) return {};
  const study = CASE_STUDIES[slug];
  return siteMetadata({ path: studioProjectHref(slug), title: study?.title ?? `${project.name} | Arup Technologies`, description: study?.description ?? project.summary, image: project.media[0] });
}

export default async function StudioProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = WORK_PROJECTS.find((item) => item.slug === slug);
  if (!project) notFound();
  const [cover, ...more] = project.media;
  const study = CASE_STUDIES[slug];
  const description = study?.intro ?? project.summary;

  return (
    <>
      <StructuredData data={breadcrumbData([{ name: "Work", path: "/work/" }, { name: project.name, path: studioProjectHref(slug) }])} />
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          "@id": `${SITE_URL}${studioProjectHref(slug)}#project`,
          name: project.name,
          description,
          abstract: project.role,
          genre: project.category,
          keywords: project.services.join(", "),
          url: `${SITE_URL}${studioProjectHref(slug)}`,
          image: project.media.map(({ src }) => `${SITE_URL}${src}`),
          creator: { "@id": `${SITE_URL}/#organization` },
          ...(project.liveHref && { sameAs: project.liveHref }),
        }}
      />
      {study && study.faqs.length > 0 && <StructuredData data={faqPageData(study.faqs)} />}
      <StudioInnerHero label={project.category} title={project.name} description={description}>
        <Link href={studioHref("work")}>Back to work</Link>
        {project.liveHref && <a href={project.liveHref} target="_blank" rel="noopener noreferrer">View live project ↗</a>}
      </StudioInnerHero>
      <StudioDetailMedia src={cover.src} alt={cover.alt} portrait={cover.fit === "contain"} />
      <StudioDetails label="Scope" title="Arup’s role.">
        <p>{project.role}</p>
        <ul>{project.services.map((service) => <li key={service}>{service}</li>)}</ul>
      </StudioDetails>
      {study && <study.Body />}
      {(slug === "hrms" || slug === "employee-management-system") && <StudioDetails label="Related service" title="Build a tool for your team.">
        <Link href={studioServiceHref("software")}>Custom software and internal tools</Link>
      </StudioDetails>}
      {more.length > 0 && <div className={styles.alternateMedia}>{more.map((item) => <StudioDetailMedia key={item.src} src={item.src} alt={item.alt} portrait={item.fit === "contain"} />)}</div>}
      <StudioContact />
    </>
  );
}
