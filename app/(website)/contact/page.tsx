import { ArrowDown, ArrowUpRight } from "lucide-react";
import { CONTACT_EMAIL } from "@/lib/utils";
import { siteMetadata } from "@/lib/site-metadata";
import { StudioContactForm } from "../studio-contact-form";
import { StudioInnerHero } from "../studio-inner";
import { studioCallHref } from "../studio-links";
import { StudioFaq } from "../studio-sections";
import styles from "../studio-inner.module.css";
import studio from "../studio.module.css";

export const metadata = siteMetadata({ path: "/contact/", title: "Book a free discovery call | Arup Technologies", description: "Request a free call on WhatsApp or send a project brief to Arup Technologies." });

export default function StudioContactPage() {
  return (
    <>
      <StudioInnerHero label="Contact" title="Let’s talk about your project." description="The first call is free. Tell us what you want to build or improve. Request a call on WhatsApp or send a written brief. We’ll arrange a time that works for your time zone.">
        <a href={studioCallHref} data-discovery-call target="_blank" rel="noopener noreferrer" className={studio.primaryButton}>Book a free call <ArrowUpRight size={17} aria-hidden="true" /></a>
        <a href="#project-brief" className={studio.textLink}>Send a project brief <ArrowDown size={16} aria-hidden="true" /></a>
      </StudioInnerHero>
      <section id="project-brief" className={styles.formSection} aria-labelledby="brief-heading">
        <div>
          <p className={studio.kicker}><span /> Project brief</p>
          <h2 id="brief-heading">Tell us what you need.</h2>
          <p>A few lines about your goals, audience and what you already have will help us prepare for the conversation.</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className={studio.textLink}>{CONTACT_EMAIL} <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
        <StudioContactForm />
      </section>
      <StudioFaq />
    </>
  );
}
