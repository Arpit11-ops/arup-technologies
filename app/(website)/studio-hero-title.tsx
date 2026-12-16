"use client";

import { useEffect, useState } from "react";
import styles from "./studio.module.css";

const labels = ["website.", "Shopify store.", "web app.", "digital project."];
const finalLabel = labels[labels.length - 1];

export function StudioHeroTitle() {
  const [word, setWord] = useState(labels[0]);
  const [changing, setChanging] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    if (!motion.matches) return;

    let index = 0;
    let length = labels[0].length;
    let erasing = true;
    let timer: number;
    const schedule = (delay: number) => { timer = window.setTimeout(step, delay); };

    function step() {
      if (erasing) {
        length -= 1;
        setWord(labels[index].slice(0, length));
        if (length > 0) {
          schedule(22);
        } else {
          index += 1;
          erasing = false;
          schedule(75);
        }
        return;
      }

      length += 1;
      setWord(labels[index].slice(0, length));
      if (length < labels[index].length) {
        schedule(31);
      } else if (index < labels.length - 1) {
        erasing = true;
        schedule(800);
      } else {
        setChanging(false);
      }
    }

    const delay = document.querySelector("#arup-studio-opening[data-running]") ? 2460 : 1250;
    timer = window.setTimeout(() => {
      setChanging(true);
      step();
    }, delay);
    const settle = () => {
      if (motion.matches) return;
      window.clearTimeout(timer);
      setWord(finalLabel);
      setChanging(false);
    };
    motion.addEventListener("change", settle);
    return () => {
      window.clearTimeout(timer);
      motion.removeEventListener("change", settle);
    };
  }, []);

  return (
    <h1 id="studio-title" className={styles.heroTitle} aria-label="Websites, Shopify stores and custom software">
      <span className={styles.titleLine} aria-hidden="true"><span>Your next</span></span>
      <span className={styles.titleLine} aria-hidden="true">
        <span className={`${styles.titleAccent} ${styles.rotatingWord}`} data-changing={changing}>{word}</span>
      </span>
    </h1>
  );
}
