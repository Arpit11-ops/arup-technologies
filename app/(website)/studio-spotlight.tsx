"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { studioProjectHref } from "./studio-links";
import studio from "./studio.module.css";
import styles from "./studio-sections.module.css";

const stories = [
  { name: "Beosam", title: "A Shopify storefront and marketplace listings for Beosam.", slug: "beosam" },
  { name: "PICL", title: "Putting PICL’s infrastructure, security and robotics services on one site.", slug: "picl" },
  { name: "NoMoreChemFear", title: "Giving chemistry students a clear path to book a demo class.", slug: "nomorechemfear" },
];

export function StudioSpotlight() {
  const [active, setActive] = useState(0);
  const story = stories[active];

  return (
    <section className={`${styles.section} ${styles.spotlight}`} aria-labelledby="spotlight-title">
      <div>
        <p id="spotlight-title" className={studio.kicker}><span /> Project spotlight</p>
        <div aria-live="polite" className={styles.spotlightStory}>
          <h2 key={story.name}>{story.title}</h2>
        </div>
        <div className={styles.spotlightChoices} role="group" aria-label="Choose a featured project">
          {stories.map(({ name }, index) => (
            <button key={name} type="button" aria-pressed={index === active} onClick={() => setActive(index)}>{name}</button>
          ))}
        </div>
        <Link href={studioProjectHref(story.slug)} className={studio.textLink}>Explore {story.name} <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </div>
    </section>
  );
}
