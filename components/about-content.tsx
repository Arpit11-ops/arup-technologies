"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { BELIEFS } from "@/lib/content";
import { assetPath } from "@/lib/utils";
import { useScrollReveal } from "./motion-primitives";

const BELIEF_CROPS = ["50% 12%", "50% 48%", "50% 88%"];
const CAPABILITY_STUDIES = [
  {
    label: "Systems landscape",
    title: "See the whole stack.",
    body: "A connected view of the channels, products, and automations that need to move together.",
    image: "/generated/hero-systems.webp",
    alt: "Arup systems landscape capability study",
  },
  {
    label: "Capability wall",
    title: "Six disciplines. One system.",
    body: "Web, growth, SEO, software, apps, and automation organised around one accountable delivery rhythm.",
    image: "/generated/capability-wall.webp",
    alt: "Arup six-discipline capability wall study",
  },
  {
    label: "Device system",
    title: "One experience across screens.",
    body: "Interfaces and workflows designed as one operating environment instead of disconnected deliverables.",
    image: "/generated/device-system.webp",
    alt: "Arup capability study across laptop, tablet, and mobile interfaces",
  },
] as const;

export function AboutContent() {
  const heroCopy = useScrollReveal({ delay: 0.08, distance: 28, blur: 6 });
  const heroMedia = useScrollReveal({ delay: 0.12, distance: 38, blur: 10 });
  const beliefsIntro = useScrollReveal({ distance: 30, blur: 6 });
  const mapReveal = useScrollReveal({ distance: 32, blur: 7 });

  return (
    <>
      <section id="top" className="relative overflow-hidden bg-bone">
        <div className="mx-auto grid max-w-[1440px] px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="flex flex-col justify-center py-16 sm:py-20 lg:col-span-5 lg:min-h-[760px] lg:py-24 lg:pr-12">
            <h1 className="max-w-[10.5ch] text-balance text-[clamp(3.4rem,6.7vw,5.5rem)] font-black leading-[0.91] tracking-[-0.04em] text-onyx">
              Close to the work. Built for the whole stack.
            </h1>

            <motion.div {...heroCopy} className="mt-8 max-w-[45ch]">
              <p className="text-pretty text-[17px] font-medium leading-[1.62] text-ink-muted">
                One accountable team across strategy, design, engineering,
                growth, and automation. Close enough to make better decisions.
                Broad enough to carry them through.
              </p>
              <a
                href="#beliefs"
                className="group mt-9 inline-flex min-h-11 items-center gap-3 border-b border-onyx pb-2 text-[14px] font-bold text-onyx transition-colors hover:border-ember hover:text-ember focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-4 focus-visible:ring-offset-bone"
              >
                How we operate
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </motion.div>
          </div>

          <motion.div
            {...heroMedia}
            className="relative min-h-[68svh] overflow-hidden bg-onyx sm:min-h-[720px] lg:col-span-7 lg:min-h-[760px]"
          >
            <Image
              src={assetPath("/generated/device-system.webp")}
              alt="Arup capability study across laptop, tablet, and mobile interfaces"
              fill
              priority
              fetchPriority="high"
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-x-0 top-0 h-px bg-bone/20" />
            <div className="absolute left-0 top-[18%] flex items-center">
              <span className="h-px w-14 bg-ember sm:w-24" />
              <span className="h-3 w-3 rounded-full border-2 border-ember bg-onyx" />
            </div>
            <div className="absolute bottom-0 right-0 max-w-[290px] bg-onyx/95 p-5 text-bone sm:p-6">
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 bg-ember" />
                <p className="text-[12px] font-bold uppercase tracking-[0.12em]">
                  Arup capability study
                </p>
              </div>
              <p className="mt-3 text-pretty text-[16px] font-medium leading-[1.5] text-bone/75">
                One connected view of the systems a growing business depends on.
              </p>
            </div>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 h-px w-full bg-ember/70 lg:w-[42%]" />
      </section>

      <section
        id="beliefs"
        aria-labelledby="beliefs-heading"
        className="relative overflow-hidden bg-onyx py-24 text-bone lg:py-36"
      >
        <div className="signal-spotlight-dark absolute inset-0 opacity-65" />
        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <motion.div
            {...beliefsIntro}
            className="grid gap-8 border-b border-bone/18 pb-14 lg:grid-cols-12 lg:items-end lg:pb-20"
          >
            <h2
              id="beliefs-heading"
              className="max-w-[11ch] text-balance text-[clamp(2.8rem,5.5vw,5.5rem)] font-black leading-[0.92] tracking-[-0.04em] lg:col-span-8"
            >
              What stays true when the brief changes.
            </h2>
            <p className="max-w-[42ch] text-pretty text-[16px] font-medium leading-[1.65] text-bone/72 lg:col-span-4 lg:pb-1">
              Tools change. Channels change. The way we take responsibility for
              the outcome does not.
            </p>
          </motion.div>

          <BeliefTimeline />
        </div>
      </section>

      <CapabilityExplorer />

      <section
        aria-labelledby="locations-heading"
        className="relative overflow-hidden bg-graphite py-20 text-bone lg:py-28"
      >
        <div className="absolute inset-x-0 top-0 h-px bg-ember/75" />
        <motion.div
          {...mapReveal}
          className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12"
        >
          <div className="grid gap-7 lg:grid-cols-12 lg:items-end">
            <h2
              id="locations-heading"
              className="max-w-[12ch] text-balance text-[clamp(2.6rem,4.7vw,4.8rem)] font-black leading-[0.94] tracking-[-0.04em] lg:col-span-7"
            >
              Two studios. One operating system.
            </h2>
            <p className="max-w-[48ch] text-pretty text-[16px] font-medium leading-[1.65] text-bone/72 lg:col-span-5 lg:justify-self-end">
              Deep local context. Shared systems. One delivery rhythm across
              India, without the account-manager relay race.
            </p>
          </div>

          <OperatingNetwork />
        </motion.div>
      </section>
    </>
  );
}

/**
 * Code donors:
 * - Aura "Featured Residences Switcher" (69437), component-library MCP id 1081.
 *   Adapted: data-driven image/detail switching and cross-fade transition.
 * - Aura "Interactive Hover-Zoom Fashion Image Gallery" (AA717A),
 *   component-library MCP id 843. Adapted: perspective thumbnail rail and
 *   neighboring-item hover response, restrained for Arup.
 */
function CapabilityExplorer() {
  const [activeStudy, setActiveStudy] = useState(0);
  const reducedMotion = useReducedMotion();
  const study = CAPABILITY_STUDIES[activeStudy];
  const reveal = useScrollReveal({ distance: 32, blur: 7 });

  return (
    <section
      aria-labelledby="capability-explorer-heading"
      className="relative overflow-hidden bg-bone py-24 lg:py-32"
    >
      <motion.div
        {...reveal}
        className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12"
      >
        <div className="grid gap-8 border-b border-onyx/15 pb-14 lg:grid-cols-12 lg:items-end lg:pb-18">
          <h2
            id="capability-explorer-heading"
            className="max-w-[12ch] text-balance text-[clamp(2.8rem,5.2vw,5.2rem)] font-black leading-[0.93] tracking-[-0.04em] text-onyx lg:col-span-8"
          >
            The stack, seen as one system.
          </h2>
          <p className="max-w-[44ch] text-pretty text-[16px] font-medium leading-[1.65] text-ink-muted lg:col-span-4">
            Three Arup capability studies. Select a view to inspect how the same
            operating idea moves from system map to screen.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <div className="relative min-h-[420px] overflow-hidden bg-onyx sm:min-h-[560px] lg:col-span-7 lg:min-h-[620px]">
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={study.image}
                initial={
                  reducedMotion
                    ? false
                    : { opacity: 0.35, clipPath: "inset(0 8% 0 0)" }
                }
                animate={{ opacity: 1, clipPath: "inset(0 0% 0 0)" }}
                exit={
                  reducedMotion
                    ? undefined
                    : { opacity: 0, clipPath: "inset(0 0 0 8%)" }
                }
                transition={{ duration: reducedMotion ? 0 : 0.45 }}
                className="absolute inset-0"
              >
                <Image
                  src={assetPath(study.image)}
                  alt={study.alt}
                  fill
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className={
                    study.image.endsWith("device-system.png")
                      ? "object-cover object-center"
                      : "object-cover"
                  }
                />
                <div className="absolute inset-x-0 bottom-0 h-px bg-ember" />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex flex-col justify-between lg:col-span-5 lg:border-l lg:border-onyx/15 lg:pl-10">
            <div>
              <p className="text-[12px] font-bold text-ember">
                0{activeStudy + 1} / 03
              </p>
              <AnimatePresence initial={false} mode="wait">
                <motion.div
                  key={study.title}
                  initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: reducedMotion ? 0 : 0.3 }}
                >
                  <h3 className="mt-4 max-w-[10ch] text-balance text-[clamp(2.4rem,4vw,4rem)] font-black leading-[0.96] tracking-[-0.035em] text-onyx">
                    {study.title}
                  </h3>
                  <p className="mt-6 max-w-[42ch] text-pretty text-[16px] font-medium leading-[1.65] text-ink-muted">
                    {study.body}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-12">
              <p className="mb-4 text-[12px] font-bold text-onyx/65">
                Select capability study
              </p>
              <div className="capability-donor-gallery flex gap-3 overflow-x-auto overflow-y-visible py-5 no-scrollbar">
                {CAPABILITY_STUDIES.map((item, index) => (
                  <button
                    key={item.label}
                    type="button"
                    aria-label={`Show ${item.label}`}
                    aria-pressed={activeStudy === index}
                    onClick={() => setActiveStudy(index)}
                    className="capability-donor-thumb group relative h-28 w-24 shrink-0 overflow-hidden border border-onyx/18 bg-onyx transition-[transform,border-color] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-4 focus-visible:ring-offset-bone data-[active=true]:border-ember"
                    data-active={activeStudy === index}
                  >
                    <Image
                      src={assetPath(item.image)}
                      alt=""
                      fill
                      sizes="96px"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.08]"
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-onyx/90 px-2 py-1.5 text-left text-[10px] font-bold leading-tight text-bone">
                      {item.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/**
 * Code donor: Aura "Animated Process Timeline Section" (6F4FB),
 * component-library MCP id 396. Its centered progress line, alternating
 * step rows, timeline dots, and staged reveals are adapted here to Arup's
 * beliefs, capability imagery, palette, and reduced-motion contract.
 */
function BeliefTimeline() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 72%", "end 58%"],
  });
  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={timelineRef} className="relative mt-4 lg:mt-10">
      <div className="absolute bottom-0 left-[13px] top-0 w-px bg-bone/18 lg:left-1/2 lg:-translate-x-1/2" />
      <motion.div
        aria-hidden="true"
        className="absolute bottom-0 left-[13px] top-0 w-px origin-top bg-ember lg:left-1/2 lg:-translate-x-1/2"
        style={{ scaleY: reducedMotion ? 1 : progressScale }}
      />

      <div className="space-y-4 lg:space-y-10">
        {BELIEFS.map((belief, index) => (
          <BeliefStory
            key={belief.lead}
            index={index}
            lead={belief.lead}
            body={belief.body}
            crop={BELIEF_CROPS[index] ?? "50% 50%"}
          />
        ))}
      </div>
    </div>
  );
}

function BeliefStory({
  index,
  lead,
  body,
  crop,
}: {
  index: number;
  lead: string;
  body: string;
  crop: string;
}) {
  const reveal = useScrollReveal({
    delay: index * 0.05,
    distance: 30,
    blur: 6,
    margin: "-8% 0px -8% 0px",
  });

  return (
    <motion.article
      {...reveal}
      className="relative grid gap-8 py-12 pl-12 sm:pl-16 lg:grid-cols-[minmax(0,1fr)_40px_minmax(0,1fr)] lg:items-center lg:gap-8 lg:py-16 lg:pl-0"
    >
      <div className="absolute left-0 top-12 flex h-7 w-7 items-center justify-center rounded-full border border-ember bg-onyx lg:static lg:col-start-2 lg:row-start-1 lg:justify-self-center">
        <span className="h-2 w-2 rounded-full bg-ember" />
      </div>

      <div
        className={
          index % 2 === 0
            ? "lg:col-start-1 lg:row-start-1 lg:pr-10 lg:text-right"
            : "lg:col-start-3 lg:row-start-1 lg:pl-10"
        }
      >
        <span className="text-[12px] font-bold text-ember">
          0{index + 1}
        </span>
        <h3
          className={
            index % 2 === 0
              ? "mt-3 max-w-[9ch] text-balance text-[clamp(2.35rem,4.2vw,4.6rem)] font-black leading-[0.95] tracking-[-0.035em] lg:ml-auto"
              : "mt-3 max-w-[9ch] text-balance text-[clamp(2.35rem,4.2vw,4.6rem)] font-black leading-[0.95] tracking-[-0.035em]"
          }
        >
          {lead}
        </h3>
        <p
          className={
            index % 2 === 0
              ? "mt-6 max-w-[46ch] text-pretty text-[16px] font-medium leading-[1.68] text-bone/72 lg:ml-auto"
              : "mt-6 max-w-[46ch] text-pretty text-[16px] font-medium leading-[1.68] text-bone/72"
          }
        >
          {body}
        </p>
      </div>

      <div
        className={
          index % 2 === 0
            ? "relative aspect-[16/10] overflow-hidden bg-slate lg:col-start-3 lg:row-start-1 lg:aspect-[4/3] lg:ml-10"
            : "relative aspect-[16/10] overflow-hidden bg-slate lg:col-start-1 lg:row-start-1 lg:aspect-[4/3] lg:mr-10"
        }
      >
        <Image
          src={assetPath("/generated/device-system.webp")}
          alt=""
          fill
          sizes="(min-width: 1024px) 52vw, 100vw"
          className="scale-[1.04] object-cover"
          style={{ objectPosition: crop }}
        />
        <div className="absolute inset-0 bg-onyx/10" />
        <div className="absolute bottom-0 left-0 h-px w-1/3 bg-ember" />
      </div>
    </motion.article>
  );
}

/**
 * Code donors:
 * - Aura "Animated Approach Feature Section with Node Grid" (300F6A4),
 *   component-library MCP id 221. Adapted: routed SVG wires, junction nodes,
 *   central hub, and responsive network topology.
 * - Aura "Interconnected Nodes Network SVG Icon" (737C88),
 *   component-library MCP id 1747. The inline SVG geometry is preserved as
 *   the operating-network hub mark.
 */
function OperatingNetwork() {
  const reducedMotion = useReducedMotion();
  const wirePaths = [
    "M 165 130 L 290 130 Q 360 130 360 200 V 255 Q 360 280 390 280 L 440 280",
    "M 165 430 L 290 430 Q 360 430 360 360 V 305 Q 360 280 390 280 L 440 280",
    "M 229 280 L 440 280",
    "M 440 280 L 560 280",
    "M 560 280 L 771 280",
    "M 835 130 L 710 130 Q 640 130 640 200 V 255 Q 640 280 610 280 L 560 280",
    "M 835 430 L 710 430 Q 640 430 640 360 V 305 Q 640 280 610 280 L 560 280",
  ];

  return (
    <div className="relative mt-16 lg:mt-20">
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
        viewBox="0 0 1000 560"
        preserveAspectRatio="xMidYMid meet"
      >
        {wirePaths.map((path) => (
          <path
            key={`base-${path}`}
            d={path}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="text-bone/18"
          />
        ))}
        {wirePaths.map((path, index) => (
          <motion.path
            key={`signal-${path}`}
            d={path}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-ember"
            initial={reducedMotion ? false : { pathLength: 0, opacity: 0 }}
            whileInView={
              reducedMotion ? undefined : { pathLength: 1, opacity: 0.9 }
            }
            viewport={{ once: true, margin: "-18% 0px -18% 0px" }}
            transition={{
              duration: 1.1,
              delay: index * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
        ))}
        <circle cx="440" cy="280" r="4" fill="currentColor" className="text-ember" />
        <circle cx="560" cy="280" r="4" fill="currentColor" className="text-ember" />
      </svg>

      <div className="relative hidden min-h-[520px] grid-cols-[1fr_180px_1fr] items-center gap-10 lg:grid">
        <OperatingNode
          city="Bengaluru"
          note="Product, engineering, and automation"
        />

        <div className="flex flex-col items-center justify-center">
          <div className="flex h-28 w-28 items-center justify-center rounded-full border border-bone/22 bg-graphite text-bone">
            <NetworkGlyph className="h-14 w-14" />
          </div>
          <Link
            href="/contact"
            className="group mt-7 inline-flex min-h-12 items-center justify-center gap-3 rounded-[4px] bg-ember px-6 text-center text-[14px] font-bold text-white transition-colors hover:bg-bone hover:text-onyx focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bone focus-visible:ring-offset-4 focus-visible:ring-offset-graphite"
          >
            Meet us through the work
            <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <OperatingNode
          city="Delhi NCR"
          note="Strategy, growth, and partnerships"
          align="right"
        />
      </div>

      <div className="relative grid gap-16 pl-10 lg:hidden">
        <div className="absolute bottom-12 left-[43px] top-12 w-px bg-ember/80" />
        <OperatingNode
          city="Bengaluru"
          note="Product, engineering, and automation"
        />
        <div className="relative z-[1] flex flex-col items-start">
          <div className="flex h-20 w-20 items-center justify-center rounded-full border border-bone/22 bg-graphite text-bone">
            <NetworkGlyph className="h-10 w-10" />
          </div>
          <Link
            href="/contact"
            className="group mt-5 inline-flex min-h-12 items-center justify-center gap-3 rounded-[4px] bg-ember px-6 text-[14px] font-bold text-white transition-colors hover:bg-bone hover:text-onyx focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bone focus-visible:ring-offset-4 focus-visible:ring-offset-graphite"
          >
            Meet us through the work
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
        <OperatingNode
          city="Delhi NCR"
          note="Strategy, growth, and partnerships"
        />
      </div>
    </div>
  );
}

function NetworkGlyph({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M25.1019 6.71339C23.0457 5.41684 20.6104 4.66666 18 4.66666C15.2909 4.66666 12.7705 5.4746 10.6667 6.86269M29.7364 11.6672C30.755 13.5511 31.3333 15.708 31.3333 18C31.3333 18.1406 31.3311 18.2807 31.3268 18.4203M22 30.7229C24.0299 30.0854 25.8506 28.9754 27.3333 27.5219M5.08671 14.6667C4.8125 15.7321 4.66666 16.849 4.66666 18C4.66666 20.1581 5.1794 22.1965 6.08971 24"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10 11.3333H13.6888L17.2197 16.6667H23.3333M14 22.1001H16.6667M28 23.3333H24.5217L19.6522 27.3333H11.3333M20.6667 10H22M26 10H26.6667M15.3333 31.3333H16.6667M10 22H10.6667"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {[
        [8.66668, 11.3333],
        [24.6667, 16.6667],
        [11.1312, 17.2765],
        [18, 22],
        [29.3333, 22.7681],
        [9.96205, 27.3333],
        [19.3333, 9.99999],
      ].map(([cx, cy]) => (
        <circle
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy}
          r="1.33333"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      ))}
    </svg>
  );
}

function OperatingNode({
  city,
  note,
  align = "left",
}: {
  city: string;
  note: string;
  align?: "left" | "right";
}) {
  return (
    <div
      className={
        align === "right"
          ? "relative flex flex-col items-start lg:items-end lg:text-right"
          : "relative flex flex-col items-start"
      }
    >
      <div className="relative flex h-[88px] w-[88px] items-center justify-center">
        <span className="absolute inset-0 rounded-full border border-bone/22" />
        <span className="absolute inset-[13px] rounded-full border border-bone/30" />
        <span className="absolute inset-[27px] rounded-full border border-bone/40" />
        <span className="h-3 w-3 rounded-full bg-ember" />
      </div>
      <h3 className="mt-5 text-balance text-[clamp(1.85rem,3vw,2.7rem)] font-black leading-none tracking-[-0.03em]">
        {city}
      </h3>
      <p className="mt-3 max-w-[34ch] text-pretty text-[15px] font-medium leading-[1.55] text-bone/68">
        {note}
      </p>
    </div>
  );
}
