import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SmoothScroll } from "@/components/smooth-scroll";
import { StudioNav, StudioQuickContact } from "./studio-nav";
import { StudioFooter } from "./studio-sections";
import { studioCallHref, studioHref } from "./studio-links";
import styles from "./studio.module.css";

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return (
    <div id="top" className={styles.studio}>
      <SmoothScroll wheelLerp={0.14} />
      <a href="#main" className={styles.skipLink}>Skip to content</a>
      <div aria-hidden="true" className={styles.progress} />
      <header className={styles.header}>
        <div className={styles.dock}>
          <Link href={studioHref()} className={styles.brand} aria-label="Arup Technologies studio home">
            <Image src="/brand/logo-transparent.webp" alt="" width={83} height={28} priority />
          </Link>
          <StudioNav />
          <a href={studioCallHref} data-discovery-call target="_blank" rel="noopener noreferrer" className={styles.headerContact}>
            <span>Book a free call</span><ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </header>
      <main id="main" tabIndex={-1}>{children}</main>
      <StudioFooter />
      <StudioQuickContact />
    </div>
  );
}
