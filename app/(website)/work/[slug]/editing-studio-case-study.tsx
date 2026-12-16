import Link from "next/link";
import { StudioDetails } from "../../studio-inner";
import { studioProjectHref, studioServiceHref } from "../../studio-links";

// Public case-study copy. Describe the studio and its checks; no client figures or unapproved creative.

export const EDITING_STUDIO_TITLE = "Editing Studio: AI-Assisted Video Ads and Reels | Arup Technologies";
export const EDITING_STUDIO_DESCRIPTION =
  "Arup’s video studio for ads and reels: motion built in code so text and packs stay exact, AI footage where it helps, every frame checked before render, and one edit delivered in every social format.";
export const EDITING_STUDIO_INTRO =
  "Arup’s own studio for video ads, reels and brand films. Motion is built in code, AI footage is used where it helps, and every piece is checked frame by frame before it ships.";

export const EDITING_STUDIO_FAQS = [
  {
    question: "Do you use AI to make the videos?",
    answer:
      "Yes, where it helps: background scenes, AI presenters, voiceovers, captions and slow motion. Product shots and on-screen text are built in code so they’re always exact, and AI-generated people are never presented as real customers.",
  },
  {
    question: "Can one video be made for every platform?",
    answer:
      "Yes. Each piece is laid out again for 9:16, 4:5, 1:1 and 16:9, so text and products stay inside each platform’s safe area instead of being cropped.",
  },
  {
    question: "How do you make sure the video is right before it’s delivered?",
    answer:
      "Frames from every beat are reviewed before rendering, and the finished file is checked against its brief, its licence records and its sound level. Each version is delivered with a note on what to check.",
  },
  {
    question: "Can you follow our brand’s rules in video?",
    answer:
      "Yes. Each client has written rules that every job reads first. For a food brand that means the same claims check as its posts and a real pack photo that is never redrawn or covered; for a fashion store it means the brand’s own fonts and motion style.",
  },
] as const;

export function EditingStudioCaseStudy() {
  return (
    <>
      <StudioDetails label="At a glance" title="One studio for ads, reels and brand films.">
        <ul>
          <li><h3>Clients</h3><p>Beosam, Brahhm’s organic food brands, and Arup Technologies itself.</p></li>
          <li><h3>Arup’s role</h3><p>Built the studio and its tools, and produces every piece.</p></li>
          <li><h3>Output</h3><p>Meta ads, Instagram reels, UGC-style reels and brand films.</p></li>
          <li><h3>Formats</h3><p>9:16, 4:5, 1:1 and 16:9 from one edit.</p></li>
        </ul>
      </StudioDetails>

      <StudioDetails label="Why" title="Video has the same risks as any marketing.">
        <p>Short videos for brands can carry the wrong text on screen, show a product wrongly, use music the brand isn’t allowed to use, or play quieter than everything else in the feed. Editing by hand in a timeline makes those mistakes easy to miss and expensive to redo.</p>
        <p>Arup built a studio where the edit is code, the rules are written down per client, and the checks run before anything is delivered.</p>
      </StudioDetails>

      <StudioDetails label="Walkthrough" title="How a piece is made.">
        <ol>
          <li><h3>Brief first</h3><p>Every job starts from a short brief: audience, one message, the call to action, platforms, formats, length and voice. The client’s own rules are read before anything else.</p></li>
          <li><h3>Client rules travel with the job</h3><p>For Brahhm’s brands, on-screen text and voiceover go through the same claims check as their posts, and the real pack photo is never redrawn, stretched or covered by text. For Beosam, the brand’s own fonts and motion style are used, and its store components are rebuilt from the real theme code.</p></li>
          <li><h3>Motion built in code</h3><p>Text, product shots and transitions are built in code rather than generated, so every word on screen is exact and the edit can be changed and rendered again in minutes.</p></li>
          <li><h3>AI where it helps</h3><p>AI tools make background scenes, talking-head shots and voiceovers, transcribe speech for captions, cut products out of photos and create smooth slow motion. The parts that must be exact, like the product and the words, stay in code.</p></li>
          <li><h3>One edit, every format</h3><p>The same piece is laid out again for each aspect ratio, keeping text inside each platform’s safe area instead of just cropping.</p></li>
          <li><h3>Checked before render</h3><p>Still frames from every beat are reviewed on a contact sheet before the full render. The finished video is then checked against its brief, its licence records and its audio level.</p></li>
          <li><h3>Every version kept</h3><p>Each round is delivered with a short note on what changed and what to check, and earlier versions stay available.</p></li>
        </ol>
      </StudioDetails>

      <StudioDetails label="Checks" title="What every delivery passes.">
        <ul>
          <li><h3>The brief matches the render</h3><p>Length, formats and scenes are compared automatically, so a late change can’t leave the video out of step with what was agreed.</p></li>
          <li><h3>Every asset is licensed</h3><p>Music, sound effects, fonts and images each need a licence record, or the check fails.</p></li>
          <li><h3>Social-ready sound</h3><p>Loudness is set to the level social platforms expect, so a reel isn’t quieter than the next one in the feed.</p></li>
          <li><h3>Readable on a phone</h3><p>Headline sizes, safe areas and reading pace are checked at phone size on the contact sheet.</p></li>
        </ul>
      </StudioDetails>

      <StudioDetails label="Questions" title="What buyers ask about the studio.">
        {EDITING_STUDIO_FAQS.map(({ question, answer }) => (
          <details key={question} name="editing-studio-questions"><summary>{question}</summary><p>{answer}</p></details>
        ))}
        <Link href={studioServiceHref("digital-marketing")}>Explore digital marketing services</Link>
        <Link href={studioProjectHref("content-studio")}>See Content Studio</Link>
        <Link href={studioProjectHref("beosam")}>See the Beosam case study</Link>
      </StudioDetails>
    </>
  );
}
