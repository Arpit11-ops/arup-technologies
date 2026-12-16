"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, Box, ChartNoAxesCombined, Workflow } from "lucide-react";
import { useScrollReveal } from "./motion-primitives";

const diagnosticItems = [
  {
    problem: "Generate demand",
    body: "Consistent leads, clearer search visibility, and campaigns that have somewhere strong to land.",
    services: ["Websites", "Digital marketing", "SEO"],
    icon: ChartNoAxesCombined,
  },
  {
    problem: "Ship a digital product",
    body: "Validate, design, build, and launch products your team and customers can actually use.",
    services: ["Software development", "App development", "Product systems"],
    icon: Box,
  },
  {
    problem: "Remove operational friction",
    body: "Automate repeated work, connect data, and reduce the handoffs that slow teams down.",
    services: ["AI automation", "Integrations", "Internal tools"],
    icon: Workflow,
    href: "/ai-workflow-automation/",
  },
];

export function FounderDiagnostic() {
  const headerReveal = useScrollReveal({ distance: 28, blur: 6 });

  return (
    <section
      id="founder-diagnostic"
      aria-labelledby="founder-diagnostic-title"
      className="relative overflow-hidden bg-bone py-24 text-onyx sm:py-28 lg:py-32"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 420"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-[-8rem] h-[24rem] text-ember"
      >
        <path
          d="M-70 338 C196 242 290 344 474 248 S756 112 928 190 1192 304 1508 116"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <motion.header
          {...headerReveal}
          className="grid gap-7 lg:grid-cols-[0.58fr_0.42fr] lg:items-end"
        >
          <div>
            <h2
              id="founder-diagnostic-title"
              className="max-w-[13ch] text-balance text-[clamp(2.8rem,5.6vw,5.4rem)] font-black leading-[0.88] tracking-[-0.04em]"
            >
              Pick your bottleneck. We'll take it from here.
            </h2>
          </div>
          <p className="max-w-[46ch] text-[15px] leading-[1.65] text-ink-muted sm:text-[16px] lg:justify-self-end">
            Every founder hits friction somewhere different. Choose what is holding you back and see how the same Arup stack moves around it.
          </p>
        </motion.header>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {diagnosticItems.map((item, index) => (
            <DiagnosticCard key={item.problem} item={item} index={index} />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/contact"
            className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-[4px] border border-ember px-6 text-[13px] font-bold text-ember transition-colors hover:bg-ember hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-4 focus-visible:ring-offset-bone motion-reduce:transition-none"
          >
            Not sure? Send the messy version
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function DiagnosticCard({
  item,
  index,
}: {
  item: (typeof diagnosticItems)[number];
  index: number;
}) {
  const reveal = useScrollReveal({ delay: index * 0.08, distance: 26, blur: 6 });
  const Icon = item.icon;

  return (
    <motion.article
      {...reveal}
      className="relative border-t border-onyx/16 pt-7 lg:border-l lg:border-t-0 lg:px-7 lg:first:border-l-0 lg:first:pl-0"
    >
      <div className="mb-10 flex items-center justify-between">
        <span className="text-[clamp(2.1rem,4vw,3.5rem)] font-normal leading-none tracking-[-0.04em] text-ember">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="grid size-12 place-items-center rounded-full bg-onyx text-bone">
          <Icon className="h-5 w-5" strokeWidth={1.7} />
        </span>
      </div>
      <h3 className="text-[1.35rem] font-black tracking-[-0.03em]">{item.problem}</h3>
      <p className="mt-3 max-w-[33ch] text-[14px] leading-[1.6] text-ink-muted">{item.body}</p>
      <div className="mt-8">
        <p className="text-[11px] font-bold text-ink-muted">How we help</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {item.services.map((service) => (
            <span
              key={service}
              className="border border-onyx/18 px-3 py-2 text-[12px] font-bold text-onyx"
            >
              {service}
            </span>
          ))}
        </div>
      </div>
      {"href" in item && item.href ? (
        <Link
          href={item.href}
          className="mt-6 inline-flex min-h-12 items-center gap-2 text-[13px] font-bold text-ember-deep underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
        >
          Explore the workflow approach
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      ) : null}
    </motion.article>
  );
}
