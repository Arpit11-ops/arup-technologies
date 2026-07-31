import type { Metadata } from "next";
import { Nav } from "@/components/nav";
import { WorkContent } from "@/components/work-content";
import { Footer } from "@/components/footer";
import { SmoothScroll } from "@/components/smooth-scroll";

export const metadata: Metadata = {
  title: "Work | Arup Technologies",
  description:
    "Selected websites, Shopify operations, product systems, and campaign work by Arup Technologies.",
};

export default function WorkPage() {
  return (
    <>
      <SmoothScroll />
      <Nav />
      <main>
        <WorkContent />
      </main>
      <Footer />
    </>
  );
}
