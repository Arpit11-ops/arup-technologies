import type { Metadata } from "next";
import { Nav } from "@/components/nav";
import { HowWeWorkContent } from "@/components/how-we-work-content";
import { EmbeddedContact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { SmoothScroll } from "@/components/smooth-scroll";

export const metadata: Metadata = {
  title: "How We Work | Arup Technologies",
  description:
    "Discover how Arup Technologies turns a messy brief into shipped, measurable work through one clear operating rhythm.",
};

export default function HowWeWorkPage() {
  return (
    <>
      <SmoothScroll />
      <Nav />
      <main>
        <HowWeWorkContent />
        <EmbeddedContact />
      </main>
      <Footer />
    </>
  );
}
