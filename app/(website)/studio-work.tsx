"use client";

import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import GlassFolder from "@/components/community/glass-folder-cards";
import { LANDING_WORK, WORK_PROJECTS } from "@/lib/work";
import { StudioDeviceScene, studioDeviceScenes, type StudioDeviceMockup } from "./studio-device-scene";
import { studioHref, studioProjectHref, studioServiceHref } from "./studio-links";
import studio from "./studio.module.css";
import styles from "./studio-sections.module.css";

const projectOrder = [
  "beosam", "picl", "content-studio", "hrms", "nomorechemfear", "employee-management-system", "jkuber", "urban-saints",
];
const projects = [
  ...projectOrder.flatMap((slug) => WORK_PROJECTS.filter((project) => project.slug === slug)),
  ...WORK_PROJECTS.filter((project) => !projectOrder.includes(project.slug)),
];

const filters = [
  { key: "All", label: "All work" },
  { key: "Websites", label: "Websites" },
  { key: "Software", label: "Software & SaaS" },
  { key: "Commerce operations", label: "E-commerce" },
  { key: "Marketing", label: "Marketing" },
] as const;

const initialCount = 4;
const portfolioScenes: Partial<Record<string, StudioDeviceMockup>> = {
  beosam: studioDeviceScenes.beosam,
  nomorechemfear: studioDeviceScenes.nomorechemfear,
};
const shortNames = new Map(LANDING_WORK.map(({ slug, shortName }) => [slug, shortName]));

export function StudioWork({ archive = false }: { archive?: boolean }) {
  const [filter, setFilter] = useState<(typeof filters)[number]["key"]>("All");
  const [expanded, setExpanded] = useState(archive);
  const [folderWidth, setFolderWidth] = useState(206);
  const grid = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const workGrid = grid.current;
    if (!workGrid) return;

    const fitFolders = () => {
      const card = workGrid.firstElementChild;
      if (card instanceof HTMLElement) {
        const limit = window.matchMedia("(max-width: 660px)").matches ? 208 : 258;
        setFolderWidth(Math.min(limit, Math.round(card.clientWidth * 0.67)));
      }
    };

    fitFolders();
    if (!window.ResizeObserver) return;
    const observer = new ResizeObserver(fitFolders);
    observer.observe(workGrid);
    return () => observer.disconnect();
  }, []);

  const filtered = filter === "All" ? projects : projects.filter((project) => project.group === filter);
  const visible = filter === "All" && !expanded ? filtered.slice(0, initialCount) : filtered;

  return (
    <section id="work" aria-labelledby={archive ? undefined : "work-title"} aria-label={archive ? "Project archive" : undefined} className={`${styles.section} ${styles.work}`} data-archive={archive || undefined}>
      {!archive && <div className={styles.sectionHead}>
        <div>
          <p className={studio.kicker}><span /> Selected work</p>
          <h2 id="work-title" className={styles.heading}>Websites and products we’ve built.</h2>
        </div>
        <div className={styles.sectionAside}>
          <p>Explore our website, e-commerce, SaaS and internal software projects.</p>
          <div className={styles.sectionLinks}>
            <Link href={studioHref("work")} className={studio.textLink}>Open the work archive <ArrowUpRight size={17} aria-hidden="true" /></Link>
            <Link href={studioServiceHref("websites")} className={studio.textLink}>Shopify redesign and website development <ArrowUpRight size={17} aria-hidden="true" /></Link>
            <Link href={studioServiceHref("ai")} className={studio.textLink}>AI workflow automation services <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
      </div>}

      <div className={styles.workControls}>
        <div className={styles.workFilters} role="group" aria-label="Filter selected work">
          {filters.map(({ key, label }) => (
            <button key={key} type="button" aria-pressed={filter === key} aria-controls="selected-work-grid" onClick={() => setFilter(key)}>
              {label}
            </button>
          ))}
        </div>
        <p aria-live="polite">{visible.length === filtered.length ? `${filtered.length} projects` : `${visible.length} of ${filtered.length} projects`}</p>
      </div>

      <div id="selected-work-grid" className={styles.workGrid} ref={grid}>
        {visible.map(({ slug, name, category, summary, media, group }) => {
          const scene = portfolioScenes[slug];
          const href = studioProjectHref(slug);
          const [cover, alternate] = media;
          const files = [
            { image: cover.src, name: cover.alt },
            {
              name: "Read case study",
              image: alternate.src,
              preview: scene && (
                <span className={styles.workFolderMedia}>
                  <StudioDeviceScene mockup={scene} sizes="272px" />
                </span>
              ),
            },
          ];

          return (
            <article key={slug} className={styles.workCard} data-case={slug} data-work-group={group}>
              <Link href={href} className={styles.workLink} aria-labelledby={`gallery-work-${slug}`}>
                <div className={styles.workVisual}>
                  <GlassFolder
                    label={shortNames.get(slug) ?? name}
                    meta={category}
                    art="none"
                    files={files}
                    pose="fanned"
                    width={folderWidth}
                    decorative
                  />
                </div>
                <div className={styles.workMeta}>
                  <div>
                    <p className={styles.category}>{category}</p>
                    <h3 id={`gallery-work-${slug}`}>{name}</h3>
                    <p className={styles.workSummary}>{summary}</p>
                  </div>
                  <span className={styles.roundArrow}><ArrowUpRight size={20} aria-hidden="true" /></span>
                </div>
              </Link>
            </article>
          );
        })}
      </div>

      {!archive && filter === "All" && projects.length > initialCount && (
        <div className={styles.workMore}>
          <button type="button" className={styles.outlineLink} aria-expanded={expanded} aria-controls="selected-work-grid" onClick={() => setExpanded((current) => !current)}>
            {expanded ? "Show fewer projects" : `Show ${projects.length - initialCount} more projects`}
            <ArrowDown size={17} aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}
