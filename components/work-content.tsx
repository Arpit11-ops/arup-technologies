"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { WORK_PROJECTS, type WorkProject } from "@/lib/work";
import { assetPath, cn } from "@/lib/utils";
import { motionEase, useMotionReady, useScrollReveal } from "./motion-primitives";
import { RouteSignal } from "./route-signal";

export function WorkContent() {
  const reduced = useReducedMotion();
  const shouldAnimate = useMotionReady() && !reduced;
  const leadProject = WORK_PROJECTS[0];
  const leadMedia = leadProject.media[0];

  return (
    <>
      <section className="relative overflow-hidden bg-onyx text-bone">
        <RouteSignal className="route-glow absolute right-[-4rem] top-[12%] h-36 w-[min(48vw,640px)] text-ember opacity-75" />
        <div className="mx-auto max-w-[1440px] px-5 pb-10 pt-16 sm:px-8 lg:px-12 lg:pb-14 lg:pt-20">
          <div className="grid min-h-[calc(100svh-76px)] content-end gap-12 lg:grid-cols-[minmax(0,.68fr)_minmax(34rem,1.32fr)] lg:items-end">
            <motion.div
              initial={shouldAnimate ? { opacity: 0, y: 30, filter: "blur(8px)" } : false}
              animate={shouldAnimate ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined}
              transition={{ duration: 0.8, ease: motionEase }}
              className="relative z-10"
            >
              <h1 className="max-w-[9ch] text-balance text-[clamp(3.6rem,7.6vw,6rem)] font-black leading-[0.86] tracking-[-0.04em]">
                Work that moved something real.
              </h1>
              <div className="mt-8 border-t border-bone/18 pt-5">
                <p className="max-w-[43ch] text-pretty text-[16px] leading-[1.6] text-bone/72 sm:text-[18px]">
                  Websites, commerce, product systems, and campaigns. Every project is labeled with the role Arup actually played.
                </p>
                <a
                  href="#nomorechemfear"
                  className="mt-7 inline-flex min-h-11 items-center gap-3 text-[13px] font-bold text-bone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
                >
                  Enter the work
                  <ArrowDownRight className="h-4 w-4 text-ember" />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={shouldAnimate ? { opacity: 0, x: 40, clipPath: "inset(0 0 0 22%)" } : false}
              animate={shouldAnimate ? { opacity: 1, x: 0, clipPath: "inset(0 0 0 0%)" } : undefined}
              transition={{ duration: 0.95, delay: 0.08, ease: motionEase }}
              className="overflow-hidden border border-bone/12 bg-slate"
            >
              <Image
                src={assetPath(leadMedia.src)}
                alt={leadMedia.alt}
                width={leadMedia.width}
                height={leadMedia.height}
                priority
                sizes="(min-width: 1024px) 62vw, calc(100vw - 40px)"
                className="h-auto w-full"
              />
              <div className="flex items-end justify-between gap-5 border-t border-bone/15 bg-slate p-5 sm:p-7">
                <div>
                  <p className="text-[clamp(1.55rem,3vw,2.8rem)] font-black tracking-[-0.03em]">
                    {leadProject.name}
                  </p>
                  <p className="mt-1 text-[12px] font-bold text-bone/68">{leadProject.category}</p>
                </div>
                <span className="h-2.5 w-2.5 rounded-full bg-ember" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-bone text-onyx">
        <div aria-hidden="true" className="absolute bottom-0 left-5 top-0 w-px bg-onyx/12 sm:left-8 lg:left-12" />
        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          {WORK_PROJECTS.map((project, index) => (
            <ProjectChapter key={project.slug} project={project} index={index} />
          ))}
        </div>
      </section>

      <section className="bg-ember px-5 py-20 text-onyx sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-9 border-y border-onyx/30 py-9 lg:flex-row lg:items-end">
          <h2 className="max-w-[11ch] text-balance text-[clamp(3rem,6vw,5.6rem)] font-black leading-[0.88] tracking-[-0.04em]">
            Bring us the messy version.
          </h2>
          <div className="lg:max-w-[30rem]">
            <p className="text-pretty text-[16px] font-medium leading-[1.6]">
              A rough brief, a store that needs ownership, or a workflow waiting to become a product.
            </p>
            <Link
              href="/contact"
              className="group mt-6 inline-flex min-h-12 items-center gap-3 bg-onyx px-6 text-[14px] font-bold text-bone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-onyx focus-visible:ring-offset-2 focus-visible:ring-offset-ember"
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

function ProjectChapter({ project, index }: { project: WorkProject; index: number }) {
  const reveal = useScrollReveal({ distance: 34, x: index % 2 === 0 ? -20 : 20, blur: 7 });

  return (
    <motion.article
      id={project.slug}
      {...reveal}
      className="relative scroll-mt-[76px] border-b border-onyx/15 py-20 first:border-t sm:py-24 lg:py-32"
    >
      <span
        aria-hidden="true"
        className="absolute left-0 top-20 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-ember bg-bone sm:top-24 lg:top-32"
      />

      <header className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(22rem,.42fr)] lg:items-end">
        <h2 className="max-w-[13ch] text-balance text-[clamp(2.5rem,6.4vw,6rem)] font-black leading-[0.87] tracking-[-0.04em] [overflow-wrap:anywhere]">
          {project.name}
        </h2>
        <div className="lg:pb-2">
          <p className="flex items-center gap-3 text-[13px] font-bold text-ember">
            <span className="h-px w-7 bg-ember" aria-hidden="true" />
            {project.category}
          </p>
          <p className="mt-4 max-w-[48ch] text-pretty text-[16px] leading-[1.65] text-ink-muted">
            {project.summary}
          </p>
        </div>
      </header>

      <ProjectMedia project={project} className="mt-9 sm:mt-12" />

      <div className="mt-8 grid gap-8 border-t border-onyx/15 pt-6 lg:grid-cols-[minmax(0,.72fr)_minmax(22rem,.28fr)] lg:gap-16">
        <div>
          <p className="text-[12px] font-bold text-ink-muted">Arup&apos;s role</p>
          <p className="mt-2 max-w-[58ch] text-[16px] font-bold leading-[1.55] text-onyx">
            {project.role}
          </p>
        </div>
        <div>
          <ul className="flex flex-wrap gap-x-5 gap-y-2" aria-label={`${project.name} services`}>
            {project.services.map((service) => (
              <li key={service} className="flex items-center gap-2 text-[12px] font-bold text-onyx/68">
                <span className="h-1.5 w-1.5 bg-ember" />
                {service}
              </li>
            ))}
          </ul>

          {project.liveHref && (
            <a
              href={project.liveHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 inline-flex min-h-11 items-center gap-2 text-[13px] font-bold text-onyx underline decoration-ember underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
            >
              Visit live project
              <ArrowUpRight className="h-4 w-4 text-ember transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

function ProjectMedia({ project, className }: { project: WorkProject; className?: string }) {
  if (project.media.length === 1) {
    const media = project.media[0];

    return (
      <div className={cn("overflow-hidden border border-onyx/12 bg-slate", className)}>
        <Image
          src={assetPath(media.src)}
          alt={media.alt}
          width={media.width}
          height={media.height}
          sizes="(min-width: 1440px) 1344px, calc(100vw - 40px)"
          className="h-auto w-full"
        />
      </div>
    );
  }

  return (
    <div className={cn("grid items-start gap-4 sm:grid-cols-12 sm:gap-5", className)}>
      {project.media.map((media, mediaIndex) => (
        <div
          key={media.src}
          className={cn(
            "overflow-hidden border border-onyx/12 bg-slate",
            mediaIndex === 0
              ? "sm:col-span-5"
              : mediaIndex === 1
                ? "sm:col-span-4 sm:mt-16"
                : "sm:col-span-3 sm:mt-32",
          )}
        >
          <Image
            src={assetPath(media.src)}
            alt={media.alt}
            width={media.width}
            height={media.height}
            sizes={
              mediaIndex === 0
                ? "(min-width: 1024px) 42vw, calc(100vw - 40px)"
                : "(min-width: 1024px) 30vw, calc(100vw - 40px)"
            }
            className="h-auto w-full"
          />
        </div>
      ))}
    </div>
  );
}
