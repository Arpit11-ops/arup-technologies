"use client";

import { ArrowUpRight, Code2, Compass, Layers3, Rocket } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { type CSSProperties, useEffect, useRef } from "react";
import { studioHref } from "./studio-links";
import styles from "./studio.module.css";

const routes = {
  desktop: {
    viewBox: "0 0 1160 1020",
    path: "M525 0 C525 82 860 62 860 165 C860 289 298 248 298 390 C298 501 892 480 892 625 C892 749 396 726 396 860 C396 955 575 926 575 1020",
  },
  mobile: {
    viewBox: "0 0 360 820",
    path: "M0 0 C0 40 39 48 39 105 C39 180 54 227 54 295 C54 367 24 415 24 488 C24 560 51 609 51 680 C51 755 27 780 27 820",
  },
};

const steps = [
  { title: "Discover", copy: "We clarify the goal, who it serves and what the first release needs to do.", icon: Compass, desktop: [860, 165], mobile: [39, 105], side: "right" },
  { title: "Shape", copy: "We map the experience and review a design with you before development starts.", icon: Layers3, desktop: [298, 390], mobile: [54, 295], side: "left" },
  { title: "Build", copy: "We build in reviewable stages, test on real devices and connect your tools.", icon: Code2, desktop: [892, 625], mobile: [24, 488], side: "right" },
  { title: "Launch", copy: "We verify the release, hand over the tools and agree what to watch after launch.", icon: Rocket, desktop: [396, 860], mobile: [51, 680], side: "left" },
] as const;

const processStages = steps.map(({ title, copy }) => ({ title, copy }));
const StudioWarpProcess = dynamic(() => import("./studio-warp-process").then((module) => module.StudioWarpProcess));

export function StudioProcess({ standalone = false }: { standalone?: boolean }) {
  const map = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = map.current;
    if (!stage) return;

    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const mobile = window.matchMedia("(max-width: 760px)");
    const markers = stage.querySelectorAll<HTMLElement>("[data-marker]");
    const routeElements = Array.from(stage.querySelectorAll<SVGSVGElement>("[data-route]")).map((svg) => {
      const path = svg.querySelector<SVGPathElement>("[data-draw]")!;
      return { path, length: path.getTotalLength(), tip: svg.querySelector<SVGGElement>("[data-tip]")! };
    });
    let frame = 0;
    let visible = true;

    function draw() {
      frame = 0;
      if (!stage || !motion.matches) return;

      const bounds = stage.getBoundingClientRect();
      const height = window.innerHeight;
      const scrollTop = window.scrollY;
      const start = scrollTop + bounds.top - height * 0.82;
      const pageEnd = document.documentElement.scrollHeight - height;
      const end = Math.min(scrollTop + bounds.bottom - height * 0.59, pageEnd);
      const progress = Math.max(0, Math.min(1, (scrollTop - start) / Math.max(1, end - start)));
      const route = routeElements[mobile.matches ? 1 : 0];
      const point = route.path.getPointAtLength(route.length * progress);

      route.path.style.strokeDashoffset = String(1 - progress);
      route.tip.setAttribute("transform", `translate(${point.x} ${point.y})`);
      route.tip.style.opacity = progress > 0 && progress < 1 ? "1" : "0";

      markers.forEach((marker, index) => {
        const anchor = mobile.matches ? steps[index].mobile : steps[index].desktop;
        const reached = String(point.y >= anchor[1] - 1);
        if (marker.dataset.reached !== reached) marker.dataset.reached = reached;
      });

      stage.dataset.motion = "true";
    }

    const schedule = () => {
      if (!frame && visible && motion.matches) frame = requestAnimationFrame(draw);
    };
    const syncPreference = () => {
      if (motion.matches) draw();
      else delete stage.dataset.motion;
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    }, { rootMargin: "180px" });

    syncPreference();
    observer.observe(stage);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", syncPreference);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", syncPreference);
    };
  }, []);

  return (
    <section id="process" aria-labelledby="process-title" className={standalone ? `${styles.process} ${styles.processWithWarp}` : styles.process}>
      <div className={styles.processIntro}>
        <div>
          <p className={styles.kicker}><span /> How we work</p>
          <h2 id="process-title" className={styles.processTitle}>From first call<br />to launch day.</h2>
        </div>
        <div className={styles.processDescription}>
          <p>See what happens at each stage, from the first conversation to a tested release.</p>
          <Link href={standalone ? "#deliverables" : studioHref("how-we-work")} className={styles.textLink}>Explore our process <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>

      {standalone ? <StudioWarpProcess steps={processStages} /> : <div className={styles.processMap} ref={map}>
        {Object.entries(routes).map(([screen, route]) => (
          <svg key={screen} data-route={screen} viewBox={route.viewBox} preserveAspectRatio="none" className={styles.route} aria-hidden="true">
            <path d={route.path} className={styles.routeGuide} vectorEffect="non-scaling-stroke" />
            <path d={route.path} data-draw="" className={styles.routeStroke} pathLength="1" vectorEffect="non-scaling-stroke" />
            <g data-tip="" className={styles.routeTip}>
              <circle r="12" className={styles.tipHalo} />
              <circle r="5" className={styles.tipCore} />
            </g>
          </svg>
        ))}

        <ol className={styles.steps}>
          {steps.map(({ title, copy, icon: Icon, desktop, mobile, side }, index) => (
            <li
              key={title}
              className={styles.step}
              data-marker=""
              data-side={side}
              style={{
                "--x": `${desktop[0] / 1160 * 100}%`,
                "--y": `${desktop[1] / 1020 * 100}%`,
                "--mobile-x": `${mobile[0] / 360 * 100}%`,
                "--mobile-y": `${mobile[1] / 820 * 100}%`,
              } as CSSProperties}
            >
              <div className={styles.stepIcon}><Icon size={23} strokeWidth={1.65} aria-hidden="true" /></div>
              <div className={styles.stepCopy}>
                <span>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>}
    </section>
  );
}
