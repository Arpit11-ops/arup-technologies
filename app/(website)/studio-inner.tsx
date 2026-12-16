import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { studioInquiryLinks, type StudioInquiryService } from "./studio-links";
import styles from "./studio-inner.module.css";
import studio from "./studio.module.css";

export function StudioInnerHero({ label, title, description, children }: { label: string; title: string; description: string; children?: ReactNode }) {
  return (
    <header className={styles.hero}>
      <p className={studio.kicker}><span />{label}</p>
      <h1>{title}</h1>
      <p>{description}</p>
      {children && <div className={studio.actions}>{children}</div>}
    </header>
  );
}

export function StudioCallActions({ service }: { service?: StudioInquiryService }) {
  const { call, brief } = studioInquiryLinks(service);

  return (
    <>
      <a href={call} data-discovery-call data-service-slug={service?.slug} target="_blank" rel="noopener noreferrer" className={studio.primaryButton}>Book a free call <ArrowUpRight size={18} aria-hidden="true" /></a>
      <Link href={brief} className={studio.textLink}>Send a project brief <ArrowUpRight size={16} aria-hidden="true" /></Link>
    </>
  );
}

export function StudioDetailMedia({ src, alt, portrait = false }: { src: string; alt: string; portrait?: boolean }) {
  return (
    <div className={styles.media} data-portrait={portrait}>
      <Image src={src} alt={alt} fill sizes="(max-width: 720px) 92vw, 76vw" />
    </div>
  );
}

export function StudioDetails({ id, label, title, children }: { id?: string; label: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className={styles.details} aria-label={title}>
      <div>
        <p className={studio.kicker}><span />{label}</p>
        <h2>{title}</h2>
      </div>
      <div className={styles.detailBody}>{children}</div>
    </section>
  );
}
