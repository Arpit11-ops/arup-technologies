"use client";

import { useEffect, useRef, useState } from "react";
import { GlassIconReveal } from "@/components/community/liquid-glass-logo-reveal";
import { TiltedGridHero, type TiltedGridImage } from "@/components/community/tilted-grid-hero";
import styles from "./studio-sections.module.css";

const frames: TiltedGridImage[] = [
  { src: "/work/snapshots/beosam-desktop.webp", alt: "Beosam Shopify storefront" },
  { src: "/work/content-studio-product-system.webp", alt: "Content Studio on desktop and tablet" },
  { src: "/work/snapshots/picl-desktop.webp", alt: "PICL website" },
  { src: "/studio/bakkit-600.webp", alt: "BAKKIT campaign creative", fit: "contain", background: "#24170e" },
  { src: "/work/snapshots/nomorechemfear-desktop.webp", alt: "NoMoreChemFear website" },
  { src: "/work/hrms-dashboard-sanitized.webp", alt: "HR management system dashboard", fit: "contain", background: "#edf2f9" },
  { src: "/work/snapshots/jkuber-desktop.webp", alt: "JKuber website" },
];

export function StudioOutro() {
  const gallery = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const target = gallery.current;
    if (!target || !window.IntersectionObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let stop: number | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      setPlaying(true);
      stop = window.setTimeout(() => setPlaying(false), 3600);
    }, { threshold: .2 });
    observer.observe(target);
    return () => {
      observer.disconnect();
      window.clearTimeout(stop);
    };
  }, []);

  return (
    <div id="closing-gallery" ref={gallery} className={styles.outro}>
      <div className={styles.outroPaper}>
        <GlassIconReveal
          className={styles.outroMark}
          logo="/brand/logo-transparent.webp"
          label="Replay Arup Technologies logo reveal"
          background="#f9f9f9"
          transparentBackground
          logoColor="#0a0a0a"
          originalColors
          tileSize={160}
          logoScale={0.94}
          finalScale={1.18}
          tuning={{ startZoom: 1.75, glide: 4.5, present: 2.18, popOut: true }}
          loop={false}
          role="button"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              event.currentTarget.click();
            }
          }}
        />
        <TiltedGridHero
          className={styles.outroBand}
          images={frames}
          tileHeight={65}
          gap={11}
          axis={46}
          curve={53}
          fade={8}
          speed={5.6}
          playing={playing}
        />
      </div>
    </div>
  );
}
