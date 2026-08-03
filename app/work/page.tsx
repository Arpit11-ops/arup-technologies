import type { Metadata } from "next";
import { Nav } from "@/components/nav";
import { WorkContent } from "@/components/work-content";
import { Footer } from "@/components/footer";
import { SmoothScroll } from "@/components/smooth-scroll";

export const metadata: Metadata = {
  title: "Work | Arup Technologies",
  description:
    "Explore 13 website, software, Shopify operations, and campaign projects by Arup Technologies.",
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
