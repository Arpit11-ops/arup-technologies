"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { LANDING_WORK } from "@/lib/work";
import { assetPath, cn } from "@/lib/utils";
import { motionEase, useScrollReveal } from "./motion-primitives";

const projectCount = LANDING_WORK.length;

function wrappedOffset(index: number, activeIndex: number) {
  let offset = index - activeIndex;

  if (offset > projectCount / 2) offset -= projectCount;
  if (offset < -projectCount / 2) offset += projectCount;

  return offset;
}

function framePosition(offset: number) {
  const distance = Math.abs(offset);
  const direction = offset < 0 ? -1 : 1;
  const xByDistance = [0, 31, 51, 66];
  const yByDistance = [0, 30, 54, 74];
  const opacityByDistance = [1, 0.48, 0, 0];

  return {
    x: `${direction * xByDistance[distance]}%`,
    y: yByDistance[distance],
    opacity: opacityByDistance[distance],
    zIndex: projectCount - distance,
  };
}

export function SelectedWork() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduced = useReducedMotion();
  const headerReveal = useScrollReveal({ distance: 26, blur: 6 });
  const desktopReveal = useScrollReveal({ distance: 26, blur: 6 });
  const mobileReveal = useScrollReveal({ distance: 26, blur: 6 });
  const activeProject = LANDING_WORK[activeIndex];

  const selectPrevious = () => {
    setActiveIndex((current) => (current - 1 + projectCount) % projectCount);
  };

  const selectNext = () => {
    setActiveIndex((current) => (current + 1) % projectCount);
  };

  const handleGalleryKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      selectPrevious();
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      selectNext();
    }

    if (event.key === "Home") {
      event.preventDefault();
      setActiveIndex(0);
    }

    if (event.key === "End") {
      event.preventDefault();
      setActiveIndex(projectCount - 1);
    }
  };

  return (
    <section
      id="selected-work"
      aria-labelledby="selected-work-title"
      className="relative scroll-mt-[76px] overflow-hidden border-y border-bone/12 bg-onyx py-24 text-bone sm:py-28 lg:py-[clamp(5rem,9svh,8rem)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[38%] h-px w-[min(92rem,118vw)] -translate-x-1/2 bg-bone/10"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <motion.header
          {...headerReveal}
          className="grid gap-7 border-b border-bone/15 pb-8 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,0.48fr)] lg:items-end"
        >
          <h2
            id="selected-work-title"
            className="max-w-[11ch] text-balance text-[clamp(2.75rem,5.4vw,5.2rem)] font-black leading-[0.88] tracking-[-0.04em]"
          >
            Work that moved something real.
          </h2>
          <div className="lg:pb-1">
            <p className="max-w-[43ch] text-pretty text-[15px] leading-[1.6] text-bone/72 sm:text-[16px]">
              Real websites and product systems, shown through the work itself.
            </p>
            <Link
              href="/work"
              className="group mt-5 inline-flex min-h-11 items-center gap-2 text-[13px] font-bold text-bone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-4 focus-visible:ring-offset-onyx"
            >
              View all work
              <ArrowUpRight className="h-4 w-4 text-ember transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
            </Link>
          </div>
        </motion.header>

        <motion.div {...desktopReveal} className="hidden lg:block">
          <div
            className="relative mx-auto mt-14 h-[clamp(31rem,58svh,38rem)] max-w-[84rem] outline-none"
            role="region"
            aria-label="Selected project gallery"
            aria-roledescription="carousel"
            tabIndex={0}
            onKeyDown={handleGalleryKeyDown}
          >
            <div className="absolute inset-x-0 top-0 flex justify-center [perspective:1600px]">
              {LANDING_WORK.map((project, index) => {
                const offset = wrappedOffset(index, activeIndex);
                const active = index === activeIndex;
                const visibleNeighbor = Math.abs(offset) <= 1;

                return (
                  <motion.button
                    key={project.slug}
                    type="button"
                    initial={false}
                    animate={
                      reduced
                        ? {
                            ...framePosition(offset),
                          }
                        : framePosition(offset)
                    }
                    transition={
                      reduced
                        ? { duration: 0 }
                        : { duration: 0.72, ease: motionEase }
                    }
                    onClick={() => setActiveIndex(index)}
                    onFocus={() => setActiveIndex(index)}
                    aria-label={`Show ${project.name}`}
                    aria-pressed={active}
                    className={cn(
                      "absolute aspect-[16/10] w-[min(70vw,46rem)] overflow-hidden border bg-slate text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-4 focus-visible:ring-offset-onyx",
                      active
                        ? "border-ember/80 shadow-[0_28px_70px_rgba(0,0,0,0.46)]"
                        : "border-bone/10 shadow-[0_18px_48px_rgba(0,0,0,0.32)]",
                      !visibleNeighbor && "pointer-events-none",
                    )}
                    style={{ transformOrigin: "50% 100%" }}
                  >
                    <span className="absolute inset-0 bg-bone/[0.035] p-2.5">
                      <span className="relative block h-full w-full overflow-hidden bg-graphite">
                        <Image
                          src={assetPath(project.media.src)}
                          alt={active ? project.media.alt : ""}
                          fill
                          sizes="(min-width: 1024px) min(70vw, 736px), 0px"
                          className={cn(
                            "object-contain transition-[filter] duration-500 motion-reduce:transition-none",
                            active
                              ? "brightness-100"
                              : "brightness-[0.34] saturate-[0.3] contrast-[0.92]",
                          )}
                          priority={index === 0}
                        />
                        <span
                          aria-hidden="true"
                          className={cn(
                            "pointer-events-none absolute inset-0 bg-onyx/45 transition-opacity duration-500 motion-reduce:transition-none",
                            active ? "opacity-0" : "opacity-100",
                          )}
                        />
                      </span>
                    </span>

                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-0 bottom-0 h-1 bg-ember transition-transform duration-500 motion-reduce:transition-none",
                        active ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                  </motion.button>
                );
              })}
            </div>
          </div>

          <div className="relative z-20 mx-auto grid min-h-[11.5rem] max-w-[72rem] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-7 border-t border-bone/15 pt-7">
            <GalleryControls
              activeIndex={activeIndex}
              onPrevious={selectPrevious}
              onNext={selectNext}
            />

            <ActiveProject project={activeProject} reduced={Boolean(reduced)} />

            <Link
              href="/work"
              className="group inline-flex min-h-11 items-center gap-2 justify-self-end text-[13px] font-bold text-bone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-4 focus-visible:ring-offset-onyx"
            >
              Explore the archive
              <ArrowUpRight className="h-4 w-4 text-ember transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
            </Link>
          </div>
        </motion.div>

        <motion.div {...mobileReveal} className="mt-10 lg:hidden">
          <div className="aspect-[16/10] overflow-hidden border border-ember/70 bg-slate p-1.5 sm:p-2">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeProject.slug}
                initial={reduced ? false : { opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduced ? { opacity: 1 } : { opacity: 0, x: -20 }}
                transition={reduced ? { duration: 0 } : { duration: 0.38, ease: motionEase }}
                className="relative h-full w-full overflow-hidden bg-graphite"
              >
                <Image
                  src={assetPath(activeProject.media.src)}
                  alt={activeProject.media.alt}
                  fill
                  sizes="(min-width: 640px) 680px, calc(100vw - 40px)"
                  className="object-contain"
                  priority={activeIndex === 0}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-5 flex items-center justify-between border-b border-bone/15 pb-5">
            <span className="text-[12px] font-bold tabular-nums text-bone/65">
              {String(activeIndex + 1).padStart(2, "0")} / {String(projectCount).padStart(2, "0")}
            </span>
            <div className="flex gap-2">
              <ControlButton label="Previous project" onClick={selectPrevious}>
                <ArrowLeft className="h-4 w-4" />
              </ControlButton>
              <ControlButton label="Next project" onClick={selectNext}>
                <ArrowRight className="h-4 w-4" />
              </ControlButton>
            </div>
          </div>

          <ActiveProject project={activeProject} reduced={Boolean(reduced)} />

          <div className="no-scrollbar -mx-5 mt-7 flex snap-x gap-2 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8">
            {LANDING_WORK.map((project, index) => (
              <button
                key={project.slug}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-pressed={index === activeIndex}
                className={cn(
                  "min-h-11 shrink-0 snap-start border px-4 text-[12px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember motion-reduce:transition-none",
                  index === activeIndex
                    ? "border-ember bg-ember text-onyx"
                    : "border-bone/18 text-bone/68 hover:border-bone/45 hover:text-bone",
                )}
              >
                {project.shortName}
              </button>
            ))}
          </div>

          <Link
            href="/work"
            className="group mt-7 inline-flex min-h-11 items-center gap-2 text-[13px] font-bold text-bone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
          >
            Explore all work
            <ArrowUpRight className="h-4 w-4 text-ember" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function GalleryControls({
  activeIndex,
  onPrevious,
  onNext,
}: {
  activeIndex: number;
  onPrevious: () => void;
  onNext: () => void;
}) {
  return (
    <div className="flex items-center gap-3">
      <ControlButton label="Previous project" onClick={onPrevious}>
        <ArrowLeft className="h-4 w-4" />
      </ControlButton>
      <span className="min-w-[4.5rem] text-center text-[12px] font-bold tabular-nums text-bone/65">
        {String(activeIndex + 1).padStart(2, "0")} / {String(projectCount).padStart(2, "0")}
      </span>
      <ControlButton label="Next project" onClick={onNext}>
        <ArrowRight className="h-4 w-4" />
      </ControlButton>
    </div>
  );
}

function ControlButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid size-11 place-items-center border border-bone/20 text-bone transition-colors hover:border-ember hover:text-ember focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-4 focus-visible:ring-offset-onyx motion-reduce:transition-none"
    >
      {children}
    </button>
  );
}

function ActiveProject({
  project,
  reduced,
}: {
  project: (typeof LANDING_WORK)[number];
  reduced: boolean;
}) {
  return (
    <div
      className="relative min-h-[12rem] min-w-0 pt-6 lg:min-h-[10.5rem] lg:pt-0"
      aria-live="polite"
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={project.slug}
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
          transition={reduced ? { duration: 0 } : { duration: 0.38, ease: motionEase }}
          className="absolute inset-x-0 top-6 lg:top-0"
        >
          <p className="text-[12px] font-bold text-ember">{project.category}</p>
          <h3 className="mt-2 text-balance text-[clamp(2rem,4vw,4.2rem)] font-black leading-[0.9] tracking-[-0.04em] [overflow-wrap:anywhere]">
            {project.name}
          </h3>
          <p className="mt-3 max-w-[50ch] text-[14px] leading-[1.6] text-bone/70">
            {project.role}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

