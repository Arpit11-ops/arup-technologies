import { siteMetadata } from "@/lib/site-metadata";
import { StudioCallActions, StudioDetails, StudioInnerHero } from "../studio-inner";
import { StudioAfterLaunch, StudioContact } from "../studio-sections";
import { StudioProcess } from "../studio-process";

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
      <StudioAfterLaunch />
      <StudioContact />
    </>
  );
}
