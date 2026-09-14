"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { LANDING_WORK } from "@/lib/work";
import { assetPath } from "@/lib/utils";
import { useScrollReveal } from "./motion-primitives";

const proofProjects = LANDING_WORK.slice(0, 3);

const proofPurpose: Record<string, string> = {
  hrms: "A workforce system shown with sanitized data, built around daily HR operations.",
  "employee-management-system":
    "A product interface for monitoring teams and turning scattered admin into a usable workflow.",
  "urban-saints": "A corporate wellness web presence designed to make the offer clear fast.",
};

export function ProofRail() {
  const headerReveal = useScrollReveal({ distance: 24, blur: 6 });

  return (
    <section
      aria-labelledby="proof-rail-title"
      className="relative overflow-hidden border-y border-onyx/12 bg-bone py-14 text-onyx sm:py-16 lg:py-20"
    >
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <motion.header
          {...headerReveal}
          className="mb-8 grid gap-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end"
        >
          <div>
            <h2
              id="proof-rail-title"
              className="text-balance text-[clamp(1.75rem,3vw,2.65rem)] font-black leading-[0.96] tracking-[-0.035em]"
            >
              Proof, not promises.
            </h2>
            <p className="mt-2 max-w-[48ch] text-[14px] leading-[1.6] text-ink-muted sm:text-[15px]">
              Three recent chapters. Real interfaces. Exact Arup roles.
            </p>
          </div>
          <Link
            href="/work"
            className="group inline-flex min-h-11 items-center gap-2 text-[13px] font-bold text-onyx focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
          >
            View all work
            <ArrowUpRight className="h-4 w-4 text-ember transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
          </Link>
        </motion.header>

        <div className="grid gap-5 lg:grid-cols-3">
          {proofProjects.map((project, index) => (
            <ProofItem key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProofItem({
  project,
  index,
}: {
  project: (typeof proofProjects)[number];
  index: number;
}) {
  const reveal = useScrollReveal({ delay: index * 0.06, distance: 26, blur: 6 });

  return (
    <motion.article {...reveal} className="group">
      <Link
        href="/work"
        className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-4 focus-visible:ring-offset-bone"
      >
        <div className="relative aspect-[16/10] overflow-hidden border border-onyx/12 bg-slate p-1.5 transition-colors duration-300 group-hover:border-ember motion-reduce:transition-none">
          <div className="relative h-full w-full overflow-hidden bg-graphite">
            <Image
              src={assetPath(project.media.src)}
              alt={project.media.alt}
              fill
              sizes="(min-width: 1024px) 31vw, calc(100vw - 40px)"
              className="object-contain transition-transform duration-500 group-hover:scale-[1.015] motion-reduce:transition-none"
            />
          </div>
        </div>
        <div className="mt-4 grid grid-cols-[minmax(0,1fr)_minmax(8rem,0.72fr)] gap-4 border-t border-onyx/12 pt-4">
          <div>
            <h3 className="text-[1.2rem] font-black tracking-[-0.03em]">{project.shortName}</h3>
            <p className="mt-1 text-[13px] font-bold text-ink-muted">{project.category}</p>
          </div>
          <div>
            <p className="text-[11px] font-bold text-ember">Arup role</p>
            <p className="mt-1 text-[12px] leading-[1.45] text-ink-muted">{project.role}</p>
          </div>
        </div>
        <p className="mt-4 max-w-[42ch] text-[13px] leading-[1.6] text-ink-muted">
          {proofPurpose[project.slug]}
        </p>
      </Link>
    </motion.article>
  );
}
