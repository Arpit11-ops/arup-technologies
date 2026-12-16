import { siteMetadata } from "@/lib/site-metadata";
import { StudioCallActions, StudioDetails, StudioInnerHero } from "../studio-inner";
import { StudioAbout, StudioAfterLaunch, StudioContact } from "../studio-sections";
import { StudioSpotlight } from "../studio-spotlight";
import { StudioTools } from "../studio-tools";

export const metadata = siteMetadata({ path: "/about/", title: "About the studio | Arup Technologies", description: "Learn how Arup Technologies, an independent digital studio, works remotely with businesses worldwide." });

export default function StudioAboutPage() {
  return (
    <>
      <StudioInnerHero label="About Arup" title="A studio you work with directly." description="Arup Technologies is an independent digital studio. We work remotely with businesses worldwide, from the first brief through launch.">
        <StudioCallActions />
      </StudioInnerHero>
      <StudioAbout standalone />
      <StudioDetails label="How we work" title="Decisions stay close to the work.">
        <article><h3>Start with a discovery call</h3><p>We establish what you need to improve, what exists today, and what a useful first release would include.</p></article>
        <article><h3>Review the work in stages</h3><p>You see the design, scope and technical decisions while there’s still time to act on feedback.</p></article>
        <article><h3>Plan for the handover</h3><p>We agree who will own updates, monitoring and support after release.</p></article>
      </StudioDetails>
      <StudioTools />
      <StudioSpotlight />
      <StudioAfterLaunch />
      <StudioContact />
    </>
  );
}
