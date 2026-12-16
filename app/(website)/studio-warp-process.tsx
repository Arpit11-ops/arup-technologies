"use client";

import { useMemo, useState } from "react";
import { WarpCarousel, WARP_CAROUSEL_CARDS } from "@/components/community/warp-carousel";
import styles from "./studio.module.css";

const stageFooters = ["Find the right scope", "Review the design", "Review the working build", "Test and hand over"];

export function StudioWarpProcess({ steps }: { steps: ReadonlyArray<{ title: string; copy: string }> }) {
  const [index, setIndex] = useState(0);
  const cards = useMemo(() => steps.map(({ title }, position) => ({
    ...WARP_CAROUSEL_CARDS[position],
    title,
    value: `0${position + 1}`,
    unit: undefined,
    footer: stageFooters[position],
    labels: undefined,
  })), [steps]);

  return (
    <div className={styles.warpProcess}>
      <div className={styles.warpStage}>
        <WarpCarousel cards={cards} index={index} onIndexChange={setIndex} autoplay={false} step={1} ariaLabel="Project delivery stages" />
      </div>
      <ol className={styles.warpSteps}>
        {steps.map(({ title, copy }, position) => (
          <li key={title}>
            <button type="button" aria-pressed={index === position} onClick={() => setIndex(position)}>{title}</button>
            <p>{copy}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
