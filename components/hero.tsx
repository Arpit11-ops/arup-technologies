"use client";

import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { WHATSAPP_HREF, assetPath } from "@/lib/utils";
import { MagneticAnchor, MotionAnchor, motionEase, useMotionReady } from "./motion-primitives";

const studies = [
  { label: "Websites", image: "/images/services/websites.webp" },
  { label: "Marketing", image: "/images/services/digital-marketing.webp" },
  { label: "Software", image: "/images/services/software-development.webp" },
  { label: "AI + automation", image: "/images/services/ai-automation.webp" },
] as const;

const services = ["Websites", "Digital marketing", "SEO", "Software", "Apps", "AI + automation"] as const;

export function Hero() {
  const reduced = useReducedMotion();
  const shouldAnimate = useMotionReady() && !reduced;
  const reveal = (delay: number, distance = 24) => ({
    initial: shouldAnimate ? { opacity: 0, y: distance, filter: "blur(8px)" } : false,
    animate: shouldAnimate ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined,
    transition: { duration: 0.78, ease: motionEase, delay },
  });

  return (
    <section id="top" className="relative overflow-hidden bg-bone text-onyx">
      <motion.div
        initial={shouldAnimate ? { opacity: 0 } : false}
        animate={shouldAnimate ? { opacity: 1 } : undefined}
        transition={{ duration: 0.72, ease: motionEase }}
        className="relative w-full"
      >
        <div className="overflow-hidden bg-[#fffcf8]">
          <div className="grid min-w-0 grid-cols-1 lg:min-h-[calc(100svh-96px)] lg:grid-cols-[48%_52%]">
            <div
              className="relative flex min-h-[36rem] min-w-0 flex-col justify-center bg-bone px-6 py-12 sm:min-h-[39rem] sm:px-10 lg:min-h-[calc(100svh-96px)] lg:px-[clamp(3.5rem,5vw,6.5rem)] lg:py-16"
            >
              <div className="relative z-10">
                <motion.h1
                  {...reveal(0.1, 34)}
                  className="text-[clamp(3.1rem,5vw,6rem)] font-black leading-[0.88] tracking-[-0.04em]"
                >
                  <span className="block whitespace-nowrap">One team for</span>
                  <span className="block whitespace-nowrap text-ember">the full stack.</span>
                </motion.h1>
                <motion.p {...reveal(0.18)} className="mt-8 max-w-[46ch] text-pretty text-[16px] leading-[1.58] text-ink-muted sm:text-[18px] lg:mt-10">
                  Websites, growth, software, apps, and AI automation—designed as one connected system so founders can move faster.
                </motion.p>
              </div>

              <motion.div {...reveal(0.26)} className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center lg:mt-12">
                <MagneticAnchor
                  href={WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex h-14 items-center justify-center gap-2 bg-ember px-7 text-[14px] font-bold text-white transition-colors hover:bg-onyx hover:text-bone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-onyx"
                  style={{ clipPath: "polygon(0 0,calc(100% - 13px) 0,100% 13px,100% 100%,13px 100%,0 calc(100% - 13px))" }}
                >
                  <MessageCircle className="h-4 w-4" />Talk on WhatsApp
                </MagneticAnchor>
                <MotionAnchor href="#selected-work" className="group inline-flex h-12 items-center gap-2 px-2 text-[13px] font-bold text-onyx focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember">
                  Explore our work
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </MotionAnchor>
              </motion.div>
            </div>

            <motion.div
              initial={shouldAnimate ? { opacity: 0, x: 34, filter: "blur(10px)" } : false}
              animate={shouldAnimate ? { opacity: 1, x: 0, filter: "blur(0px)" } : undefined}
              transition={{ duration: 0.9, ease: motionEase, delay: 0.08 }}
              className="relative min-h-[34rem] min-w-0 overflow-hidden bg-onyx sm:min-h-[40rem] lg:min-h-[calc(100svh-96px)]"
            >
              <Image src={assetPath("/generated/hero-systems.webp")} alt="Arup capability study visualizing connected websites, growth, software, and automation" fill priority fetchPriority="high" sizes="(min-width: 1024px) 58vw, calc(100vw - 24px)" className="object-cover object-[58%_center] opacity-90" />
              <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(10,10,10,0.74),rgba(10,10,10,0.12)_58%,rgba(234,91,46,0.2))]" />
              <div className="absolute inset-0 bg-ember/10 mix-blend-color" />

              <div className="absolute inset-0 flex flex-col justify-between p-7 text-bone sm:p-10 lg:p-12">
                <div className="flex items-start justify-between gap-6">
                  <p className="max-w-[11ch] text-[clamp(2rem,4vw,4rem)] font-black leading-[0.86] tracking-[-0.055em]">Connected by design.</p>
                  <p className="text-right text-[10px] font-bold uppercase leading-[1.45] tracking-[0.16em] text-bone/72">Capability<br />system 01</p>
                </div>

                <div className="flex items-end justify-between gap-6">
                  <div className="border-l border-ember pl-4">
                    <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-bone/62">One accountable partner</p>
                    <p className="mt-2 max-w-[21ch] text-[16px] font-bold leading-[1.25]">Strategy through shipped work.</p>
                  </div>
                  <motion.div aria-hidden="true" animate={shouldAnimate ? { rotate: 360 } : undefined} transition={shouldAnimate ? { duration: 22, ease: "linear", repeat: Infinity } : undefined} className="relative hidden h-28 w-28 shrink-0 rounded-full border border-bone/30 sm:block">
                    <svg viewBox="0 0 120 120" className="h-full w-full">
                      <defs><path id="hero-orbit" d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0" /></defs>
                      <text className="fill-bone text-[8px] font-bold uppercase tracking-[0.2em]"><textPath href="#hero-orbit">Web · Growth · Software · AI · </textPath></text>
                    </svg>
                    <ArrowDownRight className="absolute left-1/2 top-1/2 h-7 w-7 -translate-x-1/2 -translate-y-1/2 text-ember" strokeWidth={1.4} />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="grid min-w-0 grid-cols-1 border-t border-onyx/12 lg:grid-cols-[7fr_5fr]">
            <div className="grid min-h-[27rem] min-w-0 grid-cols-2 border-b border-onyx/12 lg:grid-cols-[1.15fr_0.85fr] lg:border-b-0 lg:border-r">
              <motion.div {...reveal(0.12)} className="relative min-h-[22rem] overflow-hidden sm:min-h-[27rem]">
                <Image src={assetPath("/generated/device-system.webp")} alt="Arup digital product study across desktop and mobile devices" fill sizes="(min-width: 1024px) 34vw, 50vw" className="object-cover" />
                <div className="absolute inset-0 bg-ember/10 mix-blend-multiply" />
              </motion.div>

              <div className="flex flex-col justify-between gap-8 p-5 sm:p-8">
                <motion.div {...reveal(0.16)}>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-ember">One system, not five vendors</p>
                  <p className="mt-5 text-pretty text-[clamp(1.4rem,2.6vw,2.35rem)] font-black leading-[0.98] tracking-[-0.04em]">Every layer works harder when it is built together.</p>
                </motion.div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="relative aspect-square overflow-hidden bg-mist"><Image src={assetPath("/images/services/seo.webp")} alt="SEO capability study" fill sizes="180px" className="object-cover" /></div>
                  <div className="relative aspect-square overflow-hidden bg-mist"><Image src={assetPath("/images/services/app-development.webp")} alt="Application development capability study" fill sizes="180px" className="object-cover" /></div>
                </div>
              </div>
            </div>

            <div className="flex min-h-[27rem] flex-col justify-between gap-7 p-5 sm:p-8 lg:p-9">
              <div className="grid grid-cols-4 gap-2 sm:gap-3">
                {studies.map((study, index) => (
                  <motion.div key={study.label} initial={shouldAnimate ? { opacity: 0, y: 16 } : false} whileInView={shouldAnimate ? { opacity: 1, y: 0 } : undefined} viewport={{ once: true }} transition={{ duration: 0.55, ease: motionEase, delay: index * 0.06 }} className="group">
                    <div className="relative aspect-square overflow-hidden bg-mist"><Image src={assetPath(study.image)} alt={`${study.label} capability study`} fill sizes="150px" className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" /></div>
                    <p className="mt-2 hidden text-[9px] font-bold uppercase tracking-[0.12em] text-ink-muted sm:block">{study.label}</p>
                  </motion.div>
                ))}
              </div>

              <motion.div {...reveal(0.2)}>
                <p className="max-w-[24ch] text-[clamp(1.75rem,3vw,3.15rem)] font-black leading-[0.93] tracking-[-0.05em]">Six capabilities. One clear direction.</p>
                <div className="mt-7 grid grid-cols-2 gap-x-5 gap-y-3 border-t border-onyx/14 pt-5 text-[10px] font-bold uppercase tracking-[0.12em] text-ink-muted sm:grid-cols-3">
                  {services.map((service) => <span key={service} className="flex items-center gap-2"><span className="h-1.5 w-1.5 shrink-0 bg-ember" />{service}</span>)}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
