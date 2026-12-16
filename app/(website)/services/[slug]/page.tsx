import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, Plus } from "lucide-react";
import { BUYER_GUIDES, buyerGuideHref } from "@/lib/buyer-guides";
import { HOSTING_PATH } from "@/lib/hosting";
import { getServiceDetail } from "@/lib/service-details";
import { SERVICES } from "@/lib/services";
import { breadcrumbData, faqPageData, siteMetadata } from "@/lib/site-metadata";
import { SITE_URL } from "@/lib/utils";
import { StructuredData } from "@/components/structured-data";
import { StudioCallActions, StudioDetailMedia, StudioDetails } from "../../studio-inner";
import { StudioContact } from "../../studio-sections";
import { studioHref, studioServiceHref } from "../../studio-links";
import styles from "./service-page.module.css";
import studio from "../../studio.module.css";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => SERVICES.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const detail = getServiceDetail(slug);
  const mockup = SERVICES.find((service) => service.slug === slug)?.mockup;
  return detail ? siteMetadata({ path: studioServiceHref(slug), title: detail.searchTitle, description: detail.searchDescription, image: mockup?.real ? mockup : undefined }) : {};
}

export default async function StudioServicePage({ params }: Props) {
  const { slug } = await params;
  const service = SERVICES.find((item) => item.slug === slug);
  const detail = getServiceDetail(slug);
  if (!service || !detail) notFound();
  const path = studioServiceHref(slug);
  const guide = BUYER_GUIDES.find(({ serviceSlug }) => serviceSlug === slug);

  return (
    <div className={styles.page}>
      <StructuredData data={breadcrumbData([{ name: "Services", path: "/services/" }, { name: service.name, path }])} />
      <StructuredData data={{ "@context": "https://schema.org", "@type": "Service", name: detail.h1, description: detail.searchDescription, url: `${SITE_URL}${path}`, provider: { "@id": `${SITE_URL}/#organization` }, areaServed: slug === "marketplace-listings" ? "India" : "Worldwide" }} />
      {detail.faqs.length > 0 && <StructuredData data={faqPageData(detail.faqs)} />}
      <header className={`${styles.container} ${styles.hero}`}>
        <Link className={styles.back} href={studioHref("services")}><ArrowLeft size={16} aria-hidden="true" /> All services</Link>
        <p className={styles.label}>Arup services</p>
        <h1>{detail.h1}</h1>
        <p className={styles.lead}>{detail.intro}</p>
        <div className={`${studio.actions} ${styles.actions}`}><StudioCallActions service={service} /></div>
      </header>

      <section className={`${styles.container} ${styles.section}`} aria-labelledby="service-fit">
        <p className={styles.label}>Is it a fit?</p>
        <h2 id="service-fit">When this service helps.</h2>
        <p className={styles.audience}>{detail.audience}</p>
        <ul className={styles.problems}>{detail.problems.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>

      {detail.scope && (
        <section className={`${styles.container} ${styles.section}`} aria-labelledby="service-scope">
          <p className={styles.label}>Scope</p>
          <h2 id="service-scope">{detail.scope.heading}</h2>
          <ul className={`${styles.problems} ${styles.scopeItems}`}>
            {detail.scope.items.map(({ title, description }) => <li key={title}><h3>{title}</h3><p>{description}</p></li>)}
          </ul>
        </section>
      )}

      <section className={styles.process} aria-labelledby="service-process">
        <p className={styles.label}>Process</p>
        <h2 id="service-process">How the work moves.</h2>
        <ol>{detail.process.map(({ label, detail: copy }, index) => (
          <li key={label}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><h3>{label}</h3><p>{copy}</p></li>
        ))}</ol>
        <p>{detail.engagement.timing}</p>
      </section>

      <section className={`${styles.container} ${styles.section}`} aria-labelledby="service-deliverables">
        <p className={styles.label}>Deliverables</p>
        <h2 id="service-deliverables">What you receive.</h2>
        <ul className={styles.outcomes}>{detail.outcomes.map((outcome) => <li key={outcome}><Check size={19} aria-hidden="true" />{outcome}</li>)}</ul>
        <p className={styles.handover}>{detail.engagement.handover}</p>
        {slug === "websites" && (
          <Link href={HOSTING_PATH} className={`${studio.textLink} ${styles.hostingLink}`}>
            Compare website hosting & care plans <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        )}
        <h3 className={styles.bringHeading}>What to bring to the first call</h3>
        <ul className={styles.bringList}>{detail.engagement.clientProvides.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>

      <section className={`${styles.container} ${styles.section} ${styles.proof}`} aria-labelledby="service-proof">
        <div>
          <p className={styles.label}>Examples</p>
          <h2 id="service-proof">See the work behind it.</h2>
          {detail.proof.map(({ label, detail: copy, href }) => (
            <article key={label}>
              <h3>{label}</h3>
              <p>{copy}</p>
              {href && <Link href={href}>Explore {label} <ArrowUpRight size={15} aria-hidden="true" /></Link>}
            </article>
          ))}
        </div>
        <figure>
          <StudioDetailMedia src={service.mockup.src} alt={service.mockup.alt} portrait={service.mockup.frame === "phone"} />
          <figcaption>{service.mockup.caption}</figcaption>
        </figure>
      </section>

      <section className={`${styles.container} ${styles.section} ${styles.faq}`} aria-labelledby="service-questions">
        <div><p className={styles.label}>Before we start</p><h2 id="service-questions">Questions about this service.</h2></div>
        <div className={styles.questions}>
          {detail.faqs.map(({ question, answer }) => (
            <details key={question} name="service-questions"><summary>{question}<Plus size={19} aria-hidden="true" /></summary><p>{answer}</p></details>
          ))}
        </div>
      </section>

      <section className={`${styles.container} ${styles.section} ${styles.related}`} aria-labelledby="service-related">
        <p className={styles.label}>Other services</p>
        <h2 id="service-related">Related workstreams.</h2>
        <ul>{SERVICES.filter(({ slug }) => detail.relatedSlugs.includes(slug)).map(({ slug, name }) => <li key={slug}><Link href={studioServiceHref(slug)}>{name} <ArrowUpRight size={16} aria-hidden="true" /></Link></li>)}</ul>
      </section>
      {guide && <StudioDetails label="Guide" title="Prepare for the project.">
        <p>{guide.description}</p>
        <Link href={buyerGuideHref(guide.slug)}>{guide.title}</Link>
      </StudioDetails>}
      <StudioContact service={service} offer={detail.cta} />
    </div>
  );
}
