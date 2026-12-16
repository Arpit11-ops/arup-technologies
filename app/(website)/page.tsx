import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { HostingPricing } from "@/components/community/hosting-pricing";
import { WORK_PROJECTS } from "@/lib/work";
import { siteMetadata } from "@/lib/site-metadata";
import { StudioDeviceScene, smallPhoneGalleryMedia, studioDeviceScenes, type StudioDeviceMockup } from "./studio-device-scene";
import { StudioGallery } from "./studio-gallery";
import { StudioHeroTitle } from "./studio-hero-title";
import { StudioOpening } from "./studio-opening";
import { StudioProcess } from "./studio-process";
import { StudioSpotlight } from "./studio-spotlight";
import { StudioTools } from "./studio-tools";
import { StudioWork } from "./studio-work";
import { StudioOutro } from "./studio-outro";
import {
  StudioAbout, StudioAfterLaunch, StudioClients, StudioContact, StudioFaq,
  StudioServices,
} from "./studio-sections";
import { studioCallHref, studioProjectHref } from "./studio-links";
import styles from "./studio.module.css";

export const metadata = siteMetadata({
  path: "/",
  title: "Arup Technologies | Shopify, Software & Digital Marketing Studio",
  description: "Arup is an independent digital studio working remotely with clients worldwide on Shopify, websites, custom software, SEO, marketing and automation.",
  image: {
    src: "/brand/social-preview.jpg",
    alt: "Arup Technologies. Design. Build. Go live.",
  },
});

type GalleryProject = {
  slug: string;
  caption: string;
  type: string;
} & ({ mockup: StudioDeviceMockup; mobileSrc?: never } | { mockup?: never; mobileSrc: string });

const featuredProjects: GalleryProject[] = [
  { slug: "nomorechemfear", caption: "NoMoreChemFear", type: "Education website", mockup: studioDeviceScenes.nomorechemfear },
  { slug: "content-studio", caption: "Content Studio", type: "AI product system", mockup: studioDeviceScenes["content-studio"] },
  { slug: "picl", caption: "PICL", type: "Corporate website", mockup: studioDeviceScenes.picl },
  { slug: "beosam", caption: "Beosam", type: "Shopify storefront", mockup: studioDeviceScenes.beosam },
  { slug: "campaign-creative", caption: "BAKKIT", type: "Campaign creative", mobileSrc: "/studio/bakkit-600.webp" },
  { slug: "hrms", caption: "HR management system", type: "Operations software", mockup: studioDeviceScenes.hrms },
  { slug: "jkuber", caption: "JKuber", type: "Professional services website", mockup: studioDeviceScenes.jkuber },
];

const projects = featuredProjects.flatMap((entry) => {
  const project = WORK_PROJECTS.find(({ slug }) => slug === entry.slug);
  return project ? [{ ...entry, src: project.media[0].src }] : [];
});

const galleryImageSizes = "(max-width: 760px) 62vw, 19vw";

function ProjectMedia({ src, mobileSrc, mockup, priority }: Pick<GalleryProject, "mockup" | "mobileSrc"> & { src: string; priority: boolean }) {
  return (
    <span className={styles.projectMedia}>
      <span className={styles.projectFrame}>
        {mockup ? (
          <StudioDeviceScene mockup={mockup} sizes={galleryImageSizes} eager={priority || mockup.device === "iphone"} priority={priority} />
        ) : (
          <picture className={styles.projectPicture}>
            <source media={smallPhoneGalleryMedia} srcSet={mobileSrc} />
            <Image src={src} alt="" fill sizes={galleryImageSizes} draggable={false} />
          </picture>
        )}
      </span>
    </span>
  );
}

export default function StudioPage() {
  return (
    <>
      <StudioOpening />
        <section aria-labelledby="studio-title" className={styles.hero}>
          <div className={styles.heroIntro}>
            <StudioHeroTitle />
          </div>

          <StudioGallery initialIndex={2}>
            {projects.map(({ slug, caption, type, src, mobileSrc, mockup }) => (
              <li key={slug} data-project={slug} data-current={slug === "picl"} className={styles.project}>
                <Link href={studioProjectHref(slug)} className={styles.projectLink}>
                  <ProjectMedia src={src} mobileSrc={mobileSrc} mockup={mockup} priority={slug === "picl"} />
                  <span className={styles.projectCaption}>
                    <span><strong>{caption}</strong><small>{type}</small></span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </StudioGallery>

          <div className={styles.heroClosing}>
            <p>Arup Technologies is an independent digital studio working remotely with businesses worldwide. We build websites, Shopify stores and software, prepare marketplace listings, and help businesses get found through search and marketing.</p>
            <div className={styles.actions}>
              <a href={studioCallHref} data-discovery-call target="_blank" rel="noopener noreferrer" className={styles.primaryButton}>Book a free call <ArrowUpRight size={18} aria-hidden="true" /></a>
              <a href="#process" className={styles.textLink}>See how we work <ArrowDown size={16} aria-hidden="true" /></a>
            </div>
          </div>
        </section>

        <StudioClients />
        <StudioWork />
        <StudioServices />
        <StudioProcess />
        <StudioAbout />
        <StudioTools />
        <StudioSpotlight />
        <StudioAfterLaunch />
        <HostingPricing showDetailsLink />
        <StudioFaq />
        <StudioContact />
        <StudioOutro />
    </>
  );
}
