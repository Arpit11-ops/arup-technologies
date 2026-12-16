"use client";

import { ArrowUpRight, Menu, MessageCircle, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { studioBriefHref, studioCallHref, studioHref } from "./studio-links";
import styles from "./studio.module.css";

const sections = [
  ["Home", ""],
  ["Work", "work"],
  ["Services", "services"],
  ["Hosting", "hosting"],
  ["Process", "how-we-work"],
  ["About", "about"],
  ["Contact", "contact"],
];

export function StudioNav() {
  const menu = useRef<HTMLDetailsElement>(null);
  const current = usePathname().replace(/\/$/, "");
  const links = sections.map(([label, segment]) => {
    const href = studioHref(segment);
    const exact = current === href.slice(0, -1);
    const active = exact || (segment && `${current}/`.startsWith(href));

    return (
      <li key={href}>
        <Link href={href} aria-current={active ? (exact ? "page" : "location") : undefined} onClick={() => {
          if (menu.current) menu.current.open = false;
        }}>{label}</Link>
      </li>
    );
  });

  return (
    <nav aria-label="Studio navigation" className={styles.navigation}>
      <ul className={styles.navLinks}>{links}</ul>
      <details ref={menu} className={styles.mobileMenu} onKeyDown={(event) => {
        if (event.key === "Escape" && event.currentTarget.open) {
          event.currentTarget.open = false;
          event.currentTarget.querySelector("summary")?.focus();
        }
      }}>
        <summary aria-label="Menu">
          <span>Menu</span><Menu size={18} aria-hidden /><X size={18} aria-hidden />
        </summary>
        <ul className={styles.navLinks}>{links}</ul>
      </details>
    </nav>
  );
}

export function StudioQuickContact() {
  return (
    <details className={styles.quickContact} onKeyDown={(event) => {
      if (event.key === "Escape") {
        event.currentTarget.open = false;
        event.currentTarget.querySelector("summary")?.focus();
      }
    }}>
      <summary aria-label="Contact options"><MessageCircle size={21} aria-hidden="true" /></summary>
      <div>
        <a href={studioCallHref} data-discovery-call target="_blank" rel="noopener noreferrer">Book a free call <ArrowUpRight size={16} aria-hidden="true" /></a>
        <Link href={studioBriefHref}>Send a project brief <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </div>
    </details>
  );
}
