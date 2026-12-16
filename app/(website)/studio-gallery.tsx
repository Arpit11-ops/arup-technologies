"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { Children, type ReactNode, useLayoutEffect, useRef, useState } from "react";
import styles from "./studio.module.css";

export function StudioGallery({ children, initialIndex }: { children: ReactNode; initialIndex: number }) {
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const count = Children.count(children);
  const [active, setActive] = useState(initialIndex);

  useLayoutEffect(() => {
    const scroller = viewport.current;
    const list = track.current;
    if (!scroller || !list) return;

    const slides = Array.from(list.children) as HTMLElement[];
    if (!slides.length) return;
    const mobile = window.matchMedia("(max-width: 760px)");
    const select = (index: number) => {
      slides.forEach((slide, i) => { slide.dataset.current = String(i === index); });
      setActive(index);
    };

    const center = () => {
      if (mobile.matches && slides[initialIndex]) {
        scroller.dataset.positioned = "true";
        const slide = slides[initialIndex];
        scroller.scrollTo({ left: slide.offsetLeft - (scroller.clientWidth - slide.offsetWidth) / 2, behavior: "instant" });
      }
      select(initialIndex);
    };

    const update = () => {
      if (!mobile.matches) return;
      const midpoint = scroller.scrollLeft + scroller.clientWidth / 2;
      const nearest = slides.reduce((closest, slide, index) => {
        const currentMidpoint = slide.offsetLeft + slide.offsetWidth / 2;
        const nearestMidpoint = slides[closest].offsetLeft + slides[closest].offsetWidth / 2;
        return Math.abs(currentMidpoint - midpoint) < Math.abs(nearestMidpoint - midpoint) ? index : closest;
      }, 0);
      select(nearest);
    };

    center();
    mobile.addEventListener("change", center);
    scroller.addEventListener("scroll", update, { passive: true });
    return () => {
      mobile.removeEventListener("change", center);
      scroller.removeEventListener("scroll", update);
    };
  }, [count, initialIndex]);

  useLayoutEffect(() => {
    const viewportElement = viewport.current;
    const trackElement = track.current;
    if (!viewportElement || !trackElement) return;
    const scroller = viewportElement;
    const list = trackElement;
    const slides = Array.from(list.children) as HTMLElement[];
    if (!slides.length) return;
    const motion = window.matchMedia("(min-width: 761px) and (prefers-reduced-motion: no-preference)");

    let travel = 0;
    let step = 0;
    let centerLeft = 0;
    let frame = 0;
    let lastTime = 0;
    let inView = false;
    let hovered = false;
    let focused = false;
    let motionElapsed = 0;
    let ready = false;
    const introDuration = 2550;

    function distance(index: number) {
      const offset = index - initialIndex - travel;
      return offset - slides.length * Math.floor(offset / slides.length + .5);
    }

    function placeCards() {
      slides.forEach((slide, index) => {
        const offset = distance(index);
        slide.style.setProperty("--flow-x", `${centerLeft + offset * step}px`);
        slide.style.setProperty("--flow-depth", String(Math.max(.72, 1 - Math.abs(offset) * .095)));
      });
    }

    function advance(now: number) {
      if (lastTime) {
        const elapsed = Math.min(now - lastTime, introDuration - motionElapsed);
        motionElapsed += elapsed;
        travel += elapsed / introDuration;
      }
      lastTime = now;
      placeCards();
      if (motionElapsed < introDuration) frame = requestAnimationFrame(advance);
      else {
        frame = 0;
        scroller.dataset.playing = "false";
      }
    }

    function syncPlayback() {
      const playing = motion.matches && ready && inView && !document.hidden && !hovered && !focused && motionElapsed < introDuration;
      scroller.dataset.playing = String(playing);
      if (playing === Boolean(frame)) return;
      lastTime = 0;
      if (playing) frame = requestAnimationFrame(advance);
      else {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    }

    function measure() {
      if (motion.matches) {
        scroller.dataset.flow = "true";
        const width = slides[0].offsetWidth;
        step = width + parseFloat(getComputedStyle(list).columnGap);
        centerLeft = (scroller.clientWidth - width) / 2;
        placeCards();
      } else {
        delete scroller.dataset.flow;
      }
      syncPlayback();
    }

    function focusCard(event: FocusEvent) {
      focused = true;
      const card = (event.target as HTMLElement).closest("li");
      const index = card ? slides.indexOf(card) : -1;
      if (motion.matches && index !== -1 && Math.abs(distance(index)) > 1.85) {
        travel = index - initialIndex;
        placeCards();
      }
      syncPlayback();
    }
    function blurCard(event: FocusEvent) {
      focused = scroller.contains(event.relatedTarget as Node | null);
      syncPlayback();
    }
    const enter = () => { hovered = true; syncPlayback(); };
    const leave = () => { hovered = false; syncPlayback(); };
    const resize = new ResizeObserver(measure);
    const intersection = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncPlayback();
    }, { threshold: .08 });
    const opening = document.querySelector("#arup-studio-opening[data-running]");
    const entrance = window.setTimeout(() => { ready = true; syncPlayback(); }, opening ? 2060 : 820);

    measure();
    resize.observe(scroller);
    intersection.observe(scroller);
    motion.addEventListener("change", measure);
    document.addEventListener("visibilitychange", syncPlayback);
    scroller.addEventListener("pointerenter", enter);
    scroller.addEventListener("pointerleave", leave);
    scroller.addEventListener("focusin", focusCard);
    scroller.addEventListener("focusout", blurCard);
    return () => {
      window.clearTimeout(entrance);
      cancelAnimationFrame(frame);
      resize.disconnect();
      intersection.disconnect();
      motion.removeEventListener("change", measure);
      document.removeEventListener("visibilitychange", syncPlayback);
      scroller.removeEventListener("pointerenter", enter);
      scroller.removeEventListener("pointerleave", leave);
      scroller.removeEventListener("focusin", focusCard);
      scroller.removeEventListener("focusout", blurCard);
    };
  }, [count, initialIndex]);

  function move(direction: number) {
    const scroller = viewport.current;
    const slide = track.current?.children[active + direction] as HTMLElement | undefined;
    if (!scroller || !slide) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    scroller.scrollTo({
      left: slide.offsetLeft - (scroller.clientWidth - slide.offsetWidth) / 2,
      behavior: reduceMotion ? "instant" : "smooth",
    });
  }

  return (
    <div
      id="featured-projects"
      className={styles.gallery}
      data-active={active}
    >
      <div className={styles.galleryViewport} ref={viewport}>
        <ul id="studio-projects" className={styles.galleryTrack} ref={track} aria-label="Selected projects">
          {children}
        </ul>
      </div>
      <div className={styles.galleryControls}>
        <button type="button" aria-label="Previous project" aria-controls="studio-projects" disabled={active === 0} onClick={() => move(-1)}>
          <ArrowLeft size={17} aria-hidden="true" />
        </button>
        <div aria-hidden="true">
          {Array.from({ length: count }, (_, index) => <span key={index} data-current={index === active} />)}
        </div>
        <button type="button" aria-label="Next project" aria-controls="studio-projects" disabled={active >= count - 1} onClick={() => move(1)}>
          <ArrowRight size={17} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
