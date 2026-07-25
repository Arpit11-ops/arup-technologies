"use client";

import { useEffect, useRef, useState } from "react";

type DeferredVideoProps = {
  src: string;
  className?: string;
  label?: string;
};

/**
 * Keeps decorative, below-fold film completely off the network until it is
 * close to the viewport. The image beneath remains the immediate fallback.
 */
export function DeferredVideo({
  src,
  className,
  label,
}: DeferredVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const connection = (
      navigator as Navigator & {
        connection?: { saveData?: boolean };
      }
    ).connection;

    if (reduced || connection?.saveData) return;

    const observer = new IntersectionObserver(
      ([entry]) => setEnabled(entry.isIntersecting),
      { rootMargin: "240px 0px", threshold: 0.01 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (enabled) void video.play().catch(() => undefined);
    else video.pause();
  }, [enabled]);

  return (
    <video
      ref={videoRef}
      loop
      muted
      playsInline
      preload="none"
      aria-label={label}
      aria-hidden={label ? undefined : "true"}
      className={className}
    >
      {enabled && <source src={src} type="video/mp4" />}
    </video>
  );
}
