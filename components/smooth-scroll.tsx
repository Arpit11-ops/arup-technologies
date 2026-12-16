"use client";

import { useEffect } from "react";

type ScrollTarget = number | HTMLElement;

declare global {
  interface Window {
    arupScrollTo?: (target: ScrollTarget) => void;
  }
}

/**
 * Smooth scrolling is a progressive desktop enhancement. Loading Lenis after
 * the browser is idle keeps it out of the critical mobile path and avoids a
 * permanent animation loop on touch devices or data-saving connections.
 */
export function SmoothScroll({ wheelLerp }: { wheelLerp?: number } = {}) {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const desktopPointer = window.matchMedia(
      "(min-width: 1024px) and (hover: hover) and (pointer: fine)",
    ).matches;
    const connection = (
      navigator as Navigator & {
        connection?: { saveData?: boolean };
      }
    ).connection;

    if (prefersReducedMotion || !desktopPointer || connection?.saveData) return;

    let cancelled = false;
    let cleanup = () => {};

    const start = async () => {
      const { default: Lenis } = await import("lenis");
      if (cancelled) return;

      const lenis = new Lenis({
        ...(wheelLerp === undefined
          ? { duration: 1.05, easing: (t: number) => 1 - Math.pow(1 - t, 3) }
          : { lerp: wheelLerp }),
        smoothWheel: true,
        touchMultiplier: 1,
        autoRaf: true,
      });

      const scrollTo = (target: ScrollTarget) => {
        lenis.scrollTo(target, {
          offset: typeof target === "number" ? 0 : -76,
        });
      };

      window.arupScrollTo = scrollTo;

      cleanup = () => {
        if (window.arupScrollTo === scrollTo) delete window.arupScrollTo;
        lenis.destroy();
      };
    };

    const idleWindow = window as Window & {
      requestIdleCallback?: (
        callback: IdleRequestCallback,
        options?: IdleRequestOptions,
      ) => number;
      cancelIdleCallback?: (handle: number) => void;
    };
    const idleId = idleWindow.requestIdleCallback
      ? idleWindow.requestIdleCallback(() => void start(), { timeout: 1800 })
      : window.setTimeout(() => void start(), 900);

    return () => {
      cancelled = true;
      if (idleWindow.cancelIdleCallback) idleWindow.cancelIdleCallback(idleId);
      else window.clearTimeout(idleId);
      cleanup();
    };
  }, [wheelLerp]);

  return null;
}
