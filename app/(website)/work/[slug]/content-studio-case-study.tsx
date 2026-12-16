import Link from "next/link";
import { StudioDetails } from "../../studio-inner";
import { studioProjectHref, studioServiceHref } from "../../studio-links";

// Public case-study copy. Describe what the system does and who approves; never publish client figures.

export const CONTENT_STUDIO_TITLE = "Content Studio: AI Content Workflow with Human Approval | Arup Technologies";
export const CONTENT_STUDIO_DESCRIPTION =
  "How Arup built and runs an AI content system for Brahhm’s organic food brands: live product facts in, a claims check against Indian food-advertising rules, founder approval before anything is made, and on-brand posts and reels out.";
export const CONTENT_STUDIO_INTRO =
  "An AI content production system Arup built and runs for Brahhm Arpan Organic’s food brands. It turns one request into an on-brand, claims-checked post, and nothing is made until the founder approves the words.";

export const CONTENT_STUDIO_FAQS = [
  {
    question: "Can AI write marketing for regulated products like food?",
    answer:
      "Yes, if the system is limited to facts it can check. Content Studio writes only from the product page and the pack, sorts every claim before writing, and never runs health or therapeutic claims.",
  },
  {
    question: "Who approves the content?",
    answer:
      "Brahhm’s founder approves the on-image text before any image is made, approves still frames before any reel is animated, and approves the finished post. Arup runs the system and prepares everything for approval.",
  },
  {
    question: "What does the system connect to?",
    answer:
      "The brands’ own websites for product facts, a library of real pack photos, image and video generation tools, and Arup’s Editing Studio for reels. Captions point shoppers back to the brand websites.",
  },
  {
    question: "Can this approach work outside marketing?",
    answer:
      "Yes. The same pattern can be applied to support replies, internal reports or proposals: read from a source of truth, check before writing, keep each client’s voice separate, use a fixed output shape, and stop for human approval before any expensive or public step.",
  },
] as const;

export function ContentStudioCaseStudy() {
  return (
    <>
      <StudioDetails label="At a glance" title="Built and run by Arup, approved by the founder.">
        <ul>
          <li><h3>Client</h3><p>Brahhm Arpan Organic and its brands: Caveman Organic, Health Fields, Pusht Organic, greendipz and Biomart.</p></li>
          <li><h3>Arup’s role</h3><p>Designed and built the system, runs it day to day, and produces the posts and reels.</p></li>
          <li><h3>Who approves</h3><p>Brahhm’s founder approves the on-image text, every still before animation, and the finished content.</p></li>
          <li><h3>Output</h3><p>Instagram posts, carousels and reels, each pointing shoppers to the brand’s own website.</p></li>
        </ul>
      </StudioDetails>

      <StudioDetails label="The problem" title="Several brands, one set of food rules.">
        <p>Brahhm runs several organic food brands. Each has its own voice and visual world, and all of them sell food, where what a post may claim is set by India’s food advertising rules.</p>
        <p>A general AI writing tool drifts between brands, repeats the same ideas, and invents benefits a product was never shown to have. Brahhm needed content at a steady pace without any of those risks.</p>
      </StudioDetails>

      <StudioDetails label="Walkthrough" title="How one post moves through Content Studio.">
        <p>Content Studio started as a simple dashboard for prompts and captions. Today it is an AI production system that Arup runs, with approval gates built in.</p>
        <ol>
          <li><h3>One request</h3><p>Arup names the brand, the product and the post type, for example a Health Fields post for its chamomile infusion. The system knows what a finished post contains, so nothing has to be re-explained.</p></li>
          <li><h3>Facts from the source</h3><p>The system reads the product’s live page on the brand’s own website and finds the real pack photo. If it can’t find a product description, it stops and asks. It never fills the gap from general knowledge.</p></li>
          <li><h3>A claims check against the rules</h3><p>Every claim is sorted before anything is written. What is printed on the pack, the certifications, how the product is made and how it’s used can be used freely. Nutrient figures need a lab report on file, because terms like “rich in” are defined under India’s FSSAI advertising regulations. Health and therapeutic claims, unprovable superlatives and wellness filler never run.</p></li>
          <li><h3>One brand at a time</h3><p>The system reads only the active brand’s rules, so Caveman’s bold voice never leaks into Health Fields.</p></li>
          <li><h3>Writing standards, checked</h3><p>Before writing, the system must read its guides for social copy, copy-editing and removing machine-sounding phrasing, and it records that it did. A caption written without them is rejected and redone.</p></li>
          <li><h3>The founder approves the words</h3><p>The text that will appear on the image goes to Brahhm’s founder first. The image is built only after it’s approved.</p></li>
          <li><h3>A complete package</h3><p>Each post comes back in the same shape: the angle, the hook, the visual direction, a ready-to-use image prompt, the caption, an alternative caption, why it should work, and a pairing suggestion. Every caption ends by sending shoppers to the brand’s own website.</p></li>
          <li><h3>Reels in stages</h3><p>Still frames are made first and approved before anything is animated, because animation is the expensive step. Finishing comes last.</p></li>
          <li><h3>No repeats</h3><p>The system keeps a record of the layouts and products it has used, and checks it before suggesting the next one.</p></li>
        </ol>
      </StudioDetails>

      <StudioDetails label="Over time" title="Built to change with the client.">
        <ul>
          <li><h3>From DMs to the website</h3><p>Posts first ended with a comment keyword that triggered a direct-message sequence. When Brahhm decided to send shoppers straight to its websites, the call to action changed across every brand.</p></li>
          <li><h3>A fairer claims check</h3><p>An early version removed so much that little was left to write. Arup reworked the check to draw on more sources, such as pack facts, preparation, use and food tradition, while keeping the same hard line on health claims.</p></li>
          <li><h3>Reels with real packs</h3><p>Reels are now finished in Arup’s Editing Studio, with the brands’ real pack photos and the same claims rules.</p></li>
        </ul>
        <Link href={studioProjectHref("editing-studio")}>See Editing Studio</Link>
      </StudioDetails>

      <StudioDetails label="Questions" title="What buyers ask about this project.">
        {CONTENT_STUDIO_FAQS.map(({ question, answer }) => (
          <details key={question} name="content-studio-questions"><summary>{question}</summary><p>{answer}</p></details>
        ))}
        <Link href={studioServiceHref("ai")}>Explore AI workflow automation services</Link>
        <Link href="/ai-workflow-automation/">Read the guide to choosing what to automate</Link>
      </StudioDetails>
    </>
  );
}
