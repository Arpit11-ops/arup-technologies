import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { StructuredData } from "@/components/structured-data";
import { SITE_URL, whatsappHrefFor } from "@/lib/utils";

const pageUrl = `${SITE_URL}/ai-workflow-automation/`;
const pageTitle = "AI Workflow Automation Guide for Businesses | Arup Technologies";
const requestCallUrl = whatsappHrefFor(
  "Hi Arup — I'd like to request the free 30-minute operations diagnostic. The workflow I want to discuss is:",
);

export const metadata: Metadata = {
  title: pageTitle,
  description:
    "Find the right fix for repetitive business work: existing SaaS, simple automation, AI with human review, or a custom tool. Request a free 30-minute operations diagnostic.",
  alternates: { canonical: "/ai-workflow-automation/" },
  openGraph: {
    title: pageTitle,
    description:
      "Map one slow workflow and decide whether SaaS, automation, AI, or a custom tool makes sense.",
    url: pageUrl,
    type: "website",
    images: [
      {
        url: "/work/content-studio-product-system.webp",
        alt: "Concept artwork of a Content Studio workspace",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description:
      "Map one slow workflow and decide whether SaaS, automation, AI, or a custom tool makes sense.",
    images: [`${SITE_URL}/work/content-studio-product-system.webp`],
  },
};

const decisions = [
  {
    option: "Keep or improve the current process",
    when: "The friction is small, rare, or caused by an unclear handoff.",
    watch: "Fix ownership and steps before buying software.",
  },
  {
    option: "Use existing SaaS",
    when: "A common need is already handled well by a tool your team can adopt.",
    watch: "Check total cost, migration work, permissions, and vendor fit.",
  },
  {
    option: "Automate a defined workflow",
    when: "The same information moves between tools in predictable steps.",
    watch: "Plan for exceptions, broken integrations, and recovery.",
  },
  {
    option: "Add AI with human review",
    when: "People repeatedly read, classify, summarize, or draft variable content.",
    watch: "Protect sensitive data and keep approval where judgment matters.",
  },
  {
    option: "Build a custom tool",
    when: "Your operating process is distinct and existing tools create more work.",
    watch: "Prove the smallest useful version before expanding scope.",
  },
];

const examples = [
  {
    problem: "Leads move between channels",
    detail:
      "A form, WhatsApp conversation, spreadsheet, and CRM can leave follow-up ownership unclear.",
  },
  {
    problem: "Reports are rebuilt every week",
    detail:
      "People copy numbers between tools, reconcile differences, and prepare the same update again.",
  },
  {
    problem: "Review work slows delivery",
    detail:
      "Documents, claims, or content wait in scattered threads without a clear approval path.",
  },
];

export default function AIWorkflowAutomationPage() {
  return (
    <>
      <Nav />
      <main>
        <StructuredData
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Article",
                "@id": `${pageUrl}#guide`,
                headline: "What should your business automate first?",
                description:
                  "A decision guide for choosing between existing software, simple automation, AI with human review, and custom tools.",
                mainEntityOfPage: pageUrl,
                image: `${SITE_URL}/work/content-studio-product-system.webp`,
                author: { "@id": `${SITE_URL}/#organization` },
                publisher: { "@id": `${SITE_URL}/#organization` },
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: "AI & workflow automation",
                    item: pageUrl,
                  },
                ],
              },
            ],
          }}
        />

        <section className="relative overflow-hidden bg-bone text-onyx">
          <div className="mx-auto grid min-h-[min(790px,90svh)] max-w-[1440px] items-end gap-16 px-5 pb-20 pt-20 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:px-12 lg:pb-28 lg:pt-28">
            <div className="relative z-10">
              <Link
                href="/services/ai/"
                className="text-[13px] font-bold text-ember-deep underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
              >
                Explore AI workflow automation services
              </Link>
              <h1 className="mt-10 max-w-[14ch] text-balance text-[clamp(2.7rem,5.2vw,5.6rem)] font-black leading-[0.88] tracking-[-0.04em]">
                What should your business automate first?
              </h1>
              <p className="mt-8 max-w-[53ch] text-[clamp(1.05rem,1.5vw,1.3rem)] leading-[1.6] text-ink-muted">
                Start with the work that keeps repeating. We map the steps,
                the tools, and the exceptions before deciding whether you need
                better SaaS, a simple automation, AI assistance, or a custom system.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href={requestCallUrl}
                  data-discovery-call
                  data-service-slug="ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center gap-3 rounded-[4px] bg-ember px-6 text-[14px] font-bold text-white transition-colors hover:bg-ember-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-4 focus-visible:ring-offset-bone"
                >
                  Request the free 30-minute diagnostic
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <Link
                  href="/work/content-studio/"
                  className="inline-flex min-h-12 items-center rounded-[4px] border border-onyx/25 px-6 text-[14px] font-bold transition-colors hover:bg-onyx hover:text-bone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-4 focus-visible:ring-offset-bone"
                >
                  See Content Studio
                </Link>
              </div>
            </div>

            <div className="relative grid min-h-[420px] content-center border-t border-onyx/20 lg:min-h-[590px] lg:border-l lg:border-t-0 lg:pl-14">
              <svg
                aria-hidden="true"
                viewBox="0 0 520 440"
                className="pointer-events-none absolute inset-0 h-full w-full text-ember/75"
                preserveAspectRatio="none"
              >
                <path
                  d="M22 64 C180 64 124 170 260 170 S336 278 498 278"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              <div className="relative space-y-8 py-14">
                {[
                  ["01", "Map the actual work", "Steps, tools, handoffs, exceptions."],
                  ["02", "Choose the smallest fix", "SaaS, logic, AI, or a custom system."],
                  ["03", "Keep a human checkpoint", "Review the decisions that carry risk."],
                ].map(([number, title, detail]) => (
                  <div key={number} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-onyx/15 bg-bone/90 py-5">
                    <span className="text-[13px] font-bold text-ember-deep">{number}</span>
                    <div>
                      <p className="text-[clamp(1.25rem,2vw,1.7rem)] font-black leading-[1.1] tracking-[-0.03em]">{title}</p>
                      <p className="mt-2 text-[14px] leading-[1.55] text-ink-muted">{detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-onyx py-24 text-bone sm:py-28 lg:py-32" aria-labelledby="decision-title">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <div className="grid gap-8 lg:grid-cols-[0.45fr_0.55fr] lg:items-end">
              <h2 id="decision-title" className="max-w-[14ch] text-balance text-[clamp(2.5rem,4.8vw,4.9rem)] font-black leading-[0.92] tracking-[-0.04em]">
                The right answer might be less software.
              </h2>
              <p className="max-w-[52ch] text-[16px] leading-[1.7] text-bone/75 lg:justify-self-end">
                We look at the cost of the current workflow, then compare the
                realistic options. AI belongs only where it handles variation
                that rules and existing tools cannot handle well.
              </p>
            </div>
            <div className="mt-16 border-t border-bone/30">
              {decisions.map((decision) => (
                <div key={decision.option} className="grid gap-3 border-b border-bone/18 py-6 lg:grid-cols-[0.36fr_0.36fr_0.28fr] lg:gap-9">
                  <h3 className="text-[20px] font-bold leading-[1.2] text-bone">{decision.option}</h3>
                  <p className="text-[14px] leading-[1.6] text-bone/75">{decision.when}</p>
                  <p className="text-[14px] leading-[1.6] text-bone/75">{decision.watch}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-bone py-24 text-onyx sm:py-28 lg:py-32" aria-labelledby="workflow-title">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <h2 id="workflow-title" className="max-w-[16ch] text-balance text-[clamp(2.4rem,4.8vw,4.7rem)] font-black leading-[0.94] tracking-[-0.04em]">
              Bring one workflow that keeps costing time.
            </h2>
            <p className="mt-6 max-w-[60ch] text-[16px] leading-[1.7] text-ink-muted">
              These are common patterns we can assess, not claims about results
              from a specific client project.
            </p>
            <div className="mt-14 grid gap-8 lg:grid-cols-3">
              {examples.map((example) => (
                <article key={example.problem} className="border-t border-onyx/25 pt-7">
                  <h3 className="max-w-[20ch] text-[clamp(1.45rem,2vw,2rem)] font-black leading-[1.08] tracking-[-0.03em]">
                    {example.problem}
                  </h3>
                  <p className="mt-5 max-w-[40ch] text-[15px] leading-[1.7] text-ink-muted">{example.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-bone pb-24 text-onyx sm:pb-28 lg:pb-32" aria-labelledby="proof-title">
          <div className="mx-auto grid max-w-[1440px] gap-10 px-5 sm:px-8 lg:grid-cols-[0.48fr_0.52fr] lg:items-center lg:gap-16 lg:px-12">
            <div className="relative aspect-[1.56] overflow-hidden bg-slate">
              <Image
                src="/work/content-studio-product-system.webp"
                alt="Concept artwork of a Content Studio workspace across desktop and tablet"
                fill
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover"
              />
            </div>
            <div>
              <h2 id="proof-title" className="max-w-[14ch] text-balance text-[clamp(2.3rem,4.2vw,4.3rem)] font-black leading-[0.94] tracking-[-0.04em]">
                A real system, with review built in.
              </h2>
              <p className="mt-6 max-w-[52ch] text-[16px] leading-[1.7] text-ink-muted">
                Content Studio is the AI content system Arup built and runs for
                Brahhm&apos;s organic food brands. It writes from verified product
                facts, checks every claim against food-advertising rules, keeps
                each brand&apos;s rules separate, and stops for the founder&apos;s
                approval before images or reels are made.
              </p>
              <Link href="/work/content-studio/" className="mt-7 inline-flex min-h-12 items-center gap-2 text-[14px] font-bold text-ember-deep underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember">
                Explore how Content Studio works <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-onyx py-24 text-bone sm:py-28 lg:py-32" aria-labelledby="diagnostic-title">
          <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.55fr_0.45fr] lg:items-end lg:px-12">
            <div>
              <h2 id="diagnostic-title" className="max-w-[13ch] text-balance text-[clamp(2.5rem,5vw,5.2rem)] font-black leading-[0.92] tracking-[-0.04em]">
                Free 30-minute operations diagnostic.
              </h2>
              <p className="mt-7 max-w-[53ch] text-[16px] leading-[1.7] text-bone/78">
                Bring one repetitive or expensive workflow. We&apos;ll ask how it
                runs today, where it slows down, and which practical option is
                worth exploring first. You leave with a sensible next step,
                even if that step is to keep your current tools.
              </p>
            </div>
            <div className="border-t border-bone/25 pt-8 lg:border-l lg:border-t-0 lg:pl-10">
              <p className="text-[15px] leading-[1.7] text-bone/78">
                Send a short note about the workflow. We&apos;ll reply personally
                to arrange the free call.
              </p>
              <a
                href={requestCallUrl}
                data-discovery-call
                data-service-slug="ai"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-12 items-center gap-3 rounded-[4px] bg-ember px-6 text-[14px] font-bold text-white transition-colors hover:bg-ember-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bone"
              >
                Request the free diagnostic
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <p className="mt-4 text-[13px] leading-[1.6] text-bone/65">
                Prefer to write? <Link href="/contact/?service=ai#project-brief" className="font-bold text-bone underline underline-offset-4">Send an automation brief.</Link>
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}


