"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { WORK_PROJECTS, type WorkProject } from "@/lib/work";
import { assetPath, cn } from "@/lib/utils";
import { motionEase, useMotionReady, useScrollReveal } from "./motion-primitives";
import { RouteSignal } from "./route-signal";

type WorkFilter = "All work" | WorkProject["group"];

const FILTERS: WorkFilter[] = [
  "All work",
  "Websites",
  "Software",
  "Marketing",
  "Commerce operations",
];

export function WorkContent() {
  const [activeFilter, setActiveFilter] = useState<WorkFilter>("All work");
  const reduced = useReducedMotion();
  const shouldAnimate = useMotionReady() && !reduced;

  const visibleProjects = useMemo(
    () =>
      activeFilter === "All work"
        ? WORK_PROJECTS
        : WORK_PROJECTS.filter((project) => project.group === activeFilter),
    [activeFilter],
  );

  return (
    <>
      <section className="signal-spotlight-light relative overflow-hidden bg-bone text-onyx">
        <RouteSignal className="absolute right-[-7rem] top-[20%] h-36 w-[min(52vw,720px)] text-ember opacity-65" />
        <div className="relative mx-auto max-w-[1440px] px-5 pb-16 pt-20 sm:px-8 sm:pb-20 lg:px-12 lg:pb-24 lg:pt-28">
          <motion.p
            initial={shouldAnimate ? { opacity: 0, y: 16 } : false}
            animate={shouldAnimate ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.55, ease: motionEase }}
            className="text-[11px] font-black uppercase tracking-[0.2em] text-ember"
          >
            Complete work archive / 13 projects
          </motion.p>

          <motion.h1
            initial={shouldAnimate ? { opacity: 0, y: 34, filter: "blur(8px)" } : false}
            animate={shouldAnimate ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined}
            transition={{ duration: 0.8, delay: 0.05, ease: motionEase }}
            className="relative mt-8 max-w-[11ch] text-balance text-[clamp(4.2rem,10.5vw,9.5rem)] font-black leading-[0.82] tracking-[-0.065em]"
          >
            Systems made to <span className="text-ember">matter.</span>
          </motion.h1>

          <motion.div
            initial={shouldAnimate ? { opacity: 0, y: 24 } : false}
            animate={shouldAnimate ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.7, delay: 0.16, ease: motionEase }}
            className="mt-11 ml-auto max-w-[42rem] border-t border-onyx/18 pt-5 sm:mt-14"
          >
            <p className="text-pretty text-[clamp(1.05rem,2vw,1.4rem)] font-medium leading-[1.5] text-ink-muted">
              Websites, internal products, commerce systems, and growth work—built to remove friction and move the business forward.
            </p>
            <a
              href="#work-archive"
              className="mt-7 inline-flex min-h-11 items-center gap-3 text-[13px] font-black text-onyx focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
            >
              Enter the archive
              <ArrowDownRight className="h-4 w-4 text-ember" />
            </a>
          </motion.div>
        </div>
      </section>

      <section id="work-archive" className="scroll-mt-[76px] bg-bone text-onyx">
        <div className="sticky top-[76px] z-20 border-y border-onyx/15 bg-bone/92 backdrop-blur-xl">
          <div className="no-scrollbar mx-auto flex max-w-[1440px] gap-2 overflow-x-auto px-5 py-4 sm:px-8 lg:px-12">
            {FILTERS.map((filter) => {
              const count =
                filter === "All work"
                  ? WORK_PROJECTS.length
                  : WORK_PROJECTS.filter((project) => project.group === filter).length;
              const active = filter === activeFilter;

              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveFilter(filter)}
                  className={cn(
                    "min-h-10 shrink-0 rounded-full border px-4 text-[12px] font-black transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 motion-reduce:transition-none",
                    active
                      ? "border-ember bg-ember text-onyx"
                      : "border-onyx/22 bg-transparent text-onyx hover:border-onyx",
                  )}
                >
                  {filter} <span className={active ? "text-onyx/62" : "text-ink-muted"}>{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:pb-36 lg:pt-24">
          <div className="mb-10 flex items-end justify-between gap-6 border-b border-onyx/15 pb-4 sm:mb-14">
            <p className="text-[11px] font-black uppercase tracking-[0.18em] text-ink-muted">
              {activeFilter}
            </p>
            <p className="text-[12px] font-bold text-ink-muted" aria-live="polite">
              {visibleProjects.length.toString().padStart(2, "0")} projects
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-5 gap-y-20 md:grid-cols-2 lg:gap-x-7 lg:gap-y-32">
            {visibleProjects.map((project, index) => (
              <ArchiveProject key={project.slug} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-onyx px-5 py-20 text-bone sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-10 border-y border-bone/18 py-10 lg:flex-row lg:items-end">
          <h2 className="max-w-[12ch] text-balance text-[clamp(2.8rem,6vw,5.8rem)] font-black leading-[0.86] tracking-[-0.055em]">
            Have a system worth <span className="text-ember">building?</span>
          </h2>
          <div className="lg:max-w-[29rem]">
            <p className="text-pretty text-[16px] leading-[1.6] text-bone/68">
              Bring the rough brief, the operational bottleneck, or the product that needs a sharper second version.
            </p>
            <Link
              href="/contact"
              className="group mt-7 inline-flex min-h-12 items-center gap-3 bg-ember px-6 text-[14px] font-black text-onyx focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bone"
            >
              Start a project
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function ArchiveProject({ project, index }: { project: WorkProject; index: number }) {
  const media = project.media[0];
  const reveal = useScrollReveal({ distance: 28, blur: 5, delay: Math.min(index % 2, 1) * 0.06 });

  return (
    <motion.article
      id={project.slug}
      {...reveal}
      className={cn("group min-w-0 scroll-mt-40", index % 2 === 1 && "md:translate-y-14 lg:translate-y-20")}
    >
      <div className="relative aspect-[16/10] overflow-hidden border border-onyx/15 bg-slate">
        <Image
          src={assetPath(media.src)}
          alt={media.alt}
          fill
          sizes="(min-width: 1440px) 660px, (min-width: 768px) 48vw, calc(100vw - 40px)"
          className={cn(
            "transition-transform duration-700 ease-out-quart group-hover:scale-[1.025] motion-reduce:transition-none",
            media.fit === "contain" ? "object-contain p-5 sm:p-8" : "object-cover object-top",
          )}
        />
        <span className="absolute left-4 top-4 bg-bone px-2.5 py-1.5 text-[10px] font-black uppercase tracking-[0.14em] text-onyx sm:left-5 sm:top-5">
          {project.group}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] gap-5 border-t border-onyx/18 pt-4">
        <div>
          <h2 className="text-balance text-[clamp(1.75rem,3.8vw,3.25rem)] font-black leading-[0.95] tracking-[-0.045em] [overflow-wrap:anywhere]">
            {project.name}
          </h2>
          <p className="mt-2 text-[12px] font-bold text-ink-muted">{project.category}</p>
        </div>
        <span className="pt-1 text-[11px] font-black tracking-[0.16em] text-ember">
          {(index + 1).toString().padStart(2, "0")}
        </span>
      </div>

      <p className="mt-5 max-w-[52ch] text-pretty text-[15px] leading-[1.6] text-ink-muted">
        {project.summary}
      </p>
      <p className="mt-4 text-[12px] font-black leading-[1.5] text-onyx">{project.role}</p>

      {project.liveHref && (
        <a
          href={project.liveHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex min-h-11 items-center gap-2 text-[12px] font-black text-onyx underline decoration-ember underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
        >
          Visit live project
          <ArrowUpRight className="h-4 w-4 text-ember transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
        </a>
      )}
      {project.slug === "beosam" && (
        <Link
          href="/work/beosam/"
          className="ml-5 mt-5 inline-flex min-h-11 items-center gap-2 text-[12px] font-black text-onyx underline decoration-ember underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
        >
          Read case study
          <ArrowUpRight className="h-4 w-4 text-ember" />
        </Link>
      )}
    </motion.article>
  );
}

