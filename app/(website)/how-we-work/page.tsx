import Link from "next/link";
import { siteMetadata } from "@/lib/site-metadata";
import { StudioCallActions, StudioDetails, StudioInnerHero } from "../studio-inner";
import { StudioAfterLaunch, StudioContact } from "../studio-sections";
import { StudioProcess } from "../studio-process";
import { studioProjectHref, studioServiceHref } from "../studio-links";

export const metadata = siteMetadata({ path: "/how-we-work/", title: "How we work | Arup Technologies", description: "Arup’s delivery process from discovery and design through build, launch and handover." });

export default function StudioProcessPage() {
  return (
    <>
      <StudioInnerHero label="How we work" title="Clear decisions at every stage." description="Start with a free discovery call. Then agree what we’re building, what you’ll review, and what a successful handover looks like."><StudioCallActions /></StudioInnerHero>
      <StudioProcess standalone />
      <StudioDetails id="deliverables" label="Deliverables" title="What you see along the way.">
        <ol>
          <li><h3>Discover</h3><p>A shared brief with goals, constraints and the priorities for the first release.</p></li>
          <li><h3>Shape</h3><p>Page structures or prototypes, reviewed before build work begins.</p></li>
          <li><h3>Build</h3><p>Working features and integrations you can review in stages.</p></li>
          <li><h3>Launch</h3><p>A checked release and handover, with follow-on support scoped where needed.</p></li>
        </ol>
      </StudioDetails>
      <StudioDetails id="in-practice" label="In practice" title="The process on real work.">
        <ul>
          <li>
            <h3>A Shopify redesign on a live store</h3>
            <p>Beosam’s new theme was built on an unpublished copy, checked link by link, and launched with its checkout still working.</p>
            <p><Link href={studioServiceHref("websites")}>Shopify redesign and website development</Link> · <Link href={studioProjectHref("beosam")}>Beosam case study</Link></p>
          </li>
          <li>
            <h3>An AI workflow with approval steps</h3>
            <p>Content Studio writes only from verified product facts and stops for the founder’s approval before any image or reel is made.</p>
            <p><Link href={studioServiceHref("ai")}>AI workflow automation services</Link> · <Link href={studioProjectHref("content-studio")}>Content Studio case study</Link></p>
          </li>
        </ul>
      </StudioDetails>
      <StudioAfterLaunch />
      <StudioContact />
    </>
  );
}
