"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { FEATURED_WORK, type WorkProject } from "@/lib/work";
import { assetPath, cn } from "@/lib/utils";
import { motionEase, useScrollReveal } from "./motion-primitives";

export function SelectedWork() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduced = useReducedMotion();
  const reveal = useScrollReveal({ distance: 26, blur: 6 });

  return (
    <section
      id="selected-work"
      className="relative scroll-mt-[76px] overflow-hidden border-y border-bone/12 bg-onyx py-24 text-bone sm:py-28 lg:py-[clamp(4rem,8svh,7rem)]"
    >
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <motion.header
          {...reveal}
          className="grid gap-7 border-b border-bone/15 pb-8 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,0.48fr)] lg:items-end"
        >
          <h2 className="max-w-[11ch] text-balance text-[clamp(3rem,6.2vw,5.8rem)] font-black leading-[0.88] tracking-[-0.04em]">
            Work that moved something real.
          </h2>
          <div className="lg:pb-1">
            <p className="max-w-[43ch] text-pretty text-[15px] leading-[1.6] text-bone/72 sm:text-[16px]">
              Real websites, live stores, product systems, and campaign work—shown with the role we actually played.
            </p>
            <Link
              href="/work"
              className="group mt-5 inline-flex min-h-11 items-center gap-2 text-[13px] font-bold text-bone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
            >
              View all work
              <ArrowUpRight className="h-4 w-4 text-ember transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
            </Link>
          </div>
        </motion.header>

        <div
          className="mt-10 hidden h-[clamp(29rem,57svh,39rem)] gap-1.5 lg:flex"
          onMouseLeave={() => setActiveIndex(0)}
        >
          {FEATURED_WORK.map((project, index) => {
            const active = index === activeIndex;
            const media = project.media[0];

            return (
              <motion.article
                key={project.slug}
                animate={{ flex: active ? 4.8 : 0.82 }}
                transition={reduced ? { duration: 0 } : { duration: 0.68, ease: motionEase }}
                className="group relative min-w-0 overflow-hidden border border-bone/12 bg-slate"
                onMouseEnter={() => setActiveIndex(index)}
                onFocusCapture={() => setActiveIndex(index)}
              >
                <Link
                  href={`/work#${project.slug}`}
                  className="flex h-full flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ember"
                  aria-label={`View ${project.name} project`}
                >
                  <div className="relative min-h-0 flex-1 overflow-hidden">
                    <Image
                      src={assetPath(media.src)}
                      alt=""
                      fill
                      sizes={active ? "(min-width: 1280px) 860px, 65vw" : "15vw"}
                      className={cn(
                        "object-cover transition-[opacity,transform] duration-700 motion-reduce:transition-none",
                        active ? "scale-[1.03] opacity-0" : "scale-100 opacity-100",
                      )}
                    />
                    <Image
                      src={assetPath(media.src)}
                      alt={active ? media.alt : ""}
                      fill
                      sizes="(min-width: 1280px) 860px, 65vw"
                      className={cn(
                        "object-contain transition-[opacity,transform] duration-700 motion-reduce:transition-none",
                        active ? "scale-100 opacity-100" : "scale-[0.985] opacity-0",
                      )}
                    />
                    <div
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(10,10,10,.22)_100%)] transition-opacity duration-500",
                        active ? "opacity-100" : "opacity-40",
                      )}
                    />
                  </div>

                  <div className="relative flex min-h-[6.75rem] items-end border-t border-bone/12 bg-onyx p-5">
                    <div className="min-w-0">
                      <h3
                        className={cn(
                          "font-black leading-[0.94] tracking-[-0.035em] transition-[font-size,color] duration-500 [overflow-wrap:anywhere]",
                          active ? "text-[clamp(1.8rem,3vw,3.4rem)] text-ember" : "text-[1.15rem] text-bone",
                        )}
                      >
                        {project.name}
                      </h3>
                      <p
                        className={cn(
                          "mt-2 overflow-hidden text-[12px] font-bold text-bone/68 transition-[max-height,opacity] duration-500",
                          active ? "max-h-8 opacity-100" : "max-h-0 opacity-0",
                        )}
                      >
                        {project.category}
                      </p>
                    </div>
                    <ArrowUpRight
                      className={cn(
                        "ml-auto h-5 w-5 shrink-0 text-ember transition-all duration-500",
                        active ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0",
                      )}
                    />
                  </div>
                </Link>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-12 space-y-16 lg:hidden">
          {FEATURED_WORK.map((project, index) => (
            <MobileWorkStory key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function MobileWorkStory({ project, index }: { project: WorkProject; index: number }) {
  const media = project.media[0];
  const reveal = useScrollReveal({ delay: index * 0.025, distance: 28, blur: 6 });

  return (
    <motion.article {...reveal} className="border-t border-bone/15 pt-4">
      <div className="flex items-center justify-between gap-4 text-[12px] font-bold text-bone/68">
        <span>{project.category}</span>
        <span className="h-px w-8 bg-ember" />
      </div>
      <div className="mt-4 overflow-hidden border border-bone/12 bg-slate">
        <Image
          src={assetPath(media.src)}
          alt={media.alt}
          width={media.width}
          height={media.height}
          sizes="(min-width: 640px) 680px, calc(100vw - 40px)"
          className="h-auto w-full"
        />
      </div>
      <h3 className="mt-6 text-balance text-[clamp(2.15rem,10vw,4.5rem)] font-black leading-[0.9] tracking-[-0.04em] [overflow-wrap:anywhere]">
        {project.name}
      </h3>
      <p className="mt-4 max-w-[42ch] text-pretty text-[14px] leading-[1.6] text-bone/72">
        {project.summary}
      </p>
      <Link
        href={`/work#${project.slug}`}
        className="mt-5 inline-flex min-h-11 items-center gap-2 text-[13px] font-bold text-bone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
      >
        View project
        <ArrowUpRight className="h-4 w-4 text-ember" />
      </Link>
    </motion.article>
  );
}
