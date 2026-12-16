"use client";

import Link from "next/link";
import { ArrowDown, ArrowRight, Check, Circle } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { PROCESS_STEPS } from "@/lib/content";
import { motionEase, useMotionReady, useScrollReveal } from "./motion-primitives";

type Stage = {
  label: string;
  promise: string;
  bring: string[];
  work: string[];
  leave: string[];
  artifact: "brief" | "scope" | "demo" | "report";
};

const STAGES: Stage[] = [
  {
    label: "Discover",
    promise: "Get clear on the real problem.",
    bring: ["Business context", "What feels stuck", "Existing evidence"],
    work: ["Founder conversation", "Problem framing", "Constraint mapping"],
    leave: ["Problem brief", "Success signal", "Recommended focus"],
    artifact: "brief",
  },
  {
    label: "Shape",
    promise: "Turn the problem into a buildable plan.",
    bring: ["Approved brief", "Business priorities", "Technical context"],
    work: ["Scope definition", "Route planning", "Risk and dependency map"],
    leave: ["Scope map", "Phased plan", "Timeline and cost"],
    artifact: "scope",
  },
  {
    label: "Build",
    promise: "Make progress visible while change is still cheap.",
    bring: ["Fast decisions", "Weekly feedback", "Access to the right people"],
    work: ["Short build cycles", "Live quality checks", "Weekly demonstrations"],
    leave: ["Working release", "Demo notes", "Decision log"],
    artifact: "demo",
  },
  {
    label: "Optimize",
    promise: "Improve what moves the business.",
    bring: ["Real usage", "Commercial context", "Customer signals"],
    work: ["Measure outcomes", "Find friction", "Ship focused iterations"],
    leave: ["Performance report", "Priority backlog", "Next useful move"],
    artifact: "report",
  },
];

const RHYTHM = [
  { label: "Plan", body: "Agree on the week’s useful outcome." },
  { label: "Build", body: "Move in short, focused cycles." },
  { label: "Demo", body: "Show the work, not a status deck." },
  { label: "Decide", body: "Choose, adjust, and move forward." },
];

const HOW_WE_WORK_ROUTE_PATH =
  "M0 43 H260 Q280 43 280 63 V83 Q280 103 300 103 H450 Q470 103 470 83 V63 Q470 43 490 43 H760 Q780 43 780 63 V83 Q780 103 800 103 H1000";

/**
 * Component-library donors:
 * - Aura "Three-Step Sticky 'How It Works' Section with Animations"
 *   (2DBF8), MCP id 259. Adapted: the sticky stacked stage narrative.
 * - Aura "Four-Step Workflow 'How It Works' Section"
 *   (53880), MCP id 293. Adapted: stage-specific process instruments.
 * - Aura "Workflow Orchestration Pipeline Section"
 *   (0114C), MCP id 2078. Adapted: the operating-rhythm signal rail.
 * - Aura "Project Timeline Status Card"
 *   (01C3EC1), MCP id 855. Adapted: transparent Done / Active / Next status.
 */
export function HowWeWorkContent() {
  return (
    <>
      <ProcessHero />
      <StageStack />
      <OperatingRhythm />
      <Deliverables />
    </>
  );
}

function ProcessHero() {
  const reduced = useReducedMotion();
  const shouldAnimate = useMotionReady() && !reduced;
  const titleReveal = useScrollReveal({ distance: 26, blur: 7 });
  const copyReveal = useScrollReveal({ delay: 0.08, distance: 22, blur: 5 });

  return (
    <section className="relative overflow-hidden bg-onyx text-bone">
      <div className="signal-spotlight-dark absolute inset-0 opacity-75" />
      <div className="relative mx-auto max-w-[1440px] px-5 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-20 lg:px-12 lg:pb-24 lg:pt-24">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <motion.div {...titleReveal}>
            <p className="mb-5 text-[12px] font-bold uppercase tracking-[0.14em] text-ember">
              How we work
            </p>
            <h1 className="max-w-[11ch] text-balance text-[clamp(3.35rem,7.6vw,5.5rem)] font-black leading-[0.89] tracking-[-0.04em]">
              Close to the work. Clear at every step.
            </h1>
          </motion.div>
          <motion.div {...copyReveal} className="lg:justify-self-end">
            <p className="max-w-[48ch] text-pretty text-[17px] font-medium leading-[1.65] text-bone/72">
              You see the decisions, the progress, and the trade-offs while the
              work is happening. No black box. No monthly theatre.
            </p>
            <Link
              href="#stages"
              className="group mt-8 inline-flex min-h-12 items-center gap-3 text-[14px] font-bold text-bone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
            >
              Follow the route
              <span className="flex h-10 w-10 items-center justify-center border border-bone/24 transition-colors group-hover:border-ember group-hover:bg-ember">
                <ArrowDown className="h-4 w-4" />
              </span>
            </Link>
          </motion.div>
        </div>

        <div className="relative mt-20 border-y border-bone/16 py-10 lg:mt-24 lg:py-14">
          <div aria-hidden="true" className="absolute inset-x-0 top-7 hidden h-28 lg:block">
            <svg
              viewBox="0 0 1000 130"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
            >
              <path
                d={HOW_WE_WORK_ROUTE_PATH}
                fill="none"
                stroke="rgba(245,241,235,.18)"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />
              <motion.path
                d={HOW_WE_WORK_ROUTE_PATH}
                fill="none"
                stroke="#ea5b2e"
                strokeWidth="2.5"
                vectorEffect="non-scaling-stroke"
                className="route-glow"
                initial={shouldAnimate ? { pathLength: 0 } : false}
                animate={shouldAnimate ? { pathLength: 1 } : undefined}
                transition={{ duration: 1.35, delay: 0.25, ease: motionEase }}
              />
            </svg>

            <div className="absolute inset-0 grid grid-cols-4">
              {PROCESS_STEPS.map((step, index) => (
                <div key={step.label} className="relative">
                  <span
                    className="absolute left-0 flex -translate-y-1/2 items-center gap-3 text-[11px] font-bold text-ember"
                    style={{ top: "33.0769%" }}
                  >
                    <span className="route-glow h-3 w-3 shrink-0 -translate-x-1/2 rounded-full border-2 border-ember bg-onyx" />
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <ol className="grid gap-0 lg:grid-cols-4">
            {PROCESS_STEPS.map((step, index) => (
              <li
                key={step.label}
                className="relative min-h-36 border-t border-bone/16 py-6 first:border-t-0 lg:min-h-44 lg:border-l lg:border-t-0 lg:px-7 lg:pb-6 lg:pt-[5.25rem] lg:first:border-l-0 lg:first:pl-0"
              >
                <span className="mb-5 flex items-center gap-3 text-[11px] font-bold text-ember lg:hidden">
                  <span className="route-glow h-3 w-3 rounded-full border-2 border-ember bg-onyx" />
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 className="text-[1.5rem] font-black tracking-[-0.03em]">
                  {step.label}
                </h2>
                <p className="mt-3 max-w-[27ch] text-[13px] font-medium leading-[1.55] text-bone/62">
                  {STAGES[index].promise}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function StageStack() {
  const headingReveal = useScrollReveal({ distance: 28, blur: 7 });

  return (
    <section id="stages" className="bg-bone py-24 text-onyx lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <motion.div
          {...headingReveal}
          className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-end"
        >
          <h2 className="max-w-[10ch] text-balance text-[clamp(2.6rem,5.2vw,4.9rem)] font-black leading-[0.91] tracking-[-0.04em]">
            Four stages. No mystery.
          </h2>
          <p className="max-w-[48ch] text-pretty text-[16px] font-medium leading-[1.65] text-onyx/66 lg:justify-self-end">
            Each stage starts with a clear input and ends with something you
            can inspect, approve, and use.
          </p>
        </motion.div>

        <div className="mt-16 lg:mt-24">
          {STAGES.map((stage, index) => (
            <StagePanel key={stage.label} stage={stage} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StagePanel({ stage, index }: { stage: Stage; index: number }) {
  const reveal = useScrollReveal({ distance: 26, blur: 5, margin: "-6% 0px -6% 0px" });

  return (
    <motion.article
      {...reveal}
      style={{ top: 94 + index * 12, zIndex: index + 1 }}
      className="mb-6 border border-onyx/20 bg-bone shadow-[0_-12px_32px_rgba(10,10,10,.05)] lg:sticky"
    >
      <div className="grid gap-8 border-b border-onyx/16 px-5 py-6 sm:px-8 lg:grid-cols-[auto_1fr_auto] lg:items-center lg:px-10">
        <span className="text-[clamp(2.5rem,4.8vw,4.6rem)] font-black leading-none tracking-[-0.04em]">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3 className="text-[clamp(2rem,4vw,3.6rem)] font-black leading-none tracking-[-0.035em]">
          {stage.label}
        </h3>
        <p className="max-w-[32ch] text-[14px] font-bold leading-[1.5] text-onyx/65 lg:text-right">
          {stage.promise}
        </p>
      </div>

      <div className="grid gap-10 px-5 py-8 sm:px-8 lg:grid-cols-[1fr_1.08fr] lg:gap-14 lg:px-10 lg:py-12">
        <div className="grid gap-7 sm:grid-cols-3 lg:gap-5">
          <StageList label="You bring" items={stage.bring} />
          <StageList label="We do" items={stage.work} />
          <StageList label="You leave with" items={stage.leave} />
        </div>
        <ProcessInstrument type={stage.artifact} />
      </div>
    </motion.article>
  );
}

function StageList({ label, items }: { label: string; items: string[] }) {
  return (
    <div className="border-t border-onyx/18 pt-4">
      <h4 className="text-[11px] font-bold uppercase tracking-[0.12em] text-ember">
        {label}
      </h4>
      <ul className="mt-5 space-y-3">
        {items.map((item) => (
          <li key={item} className="text-[13px] font-medium leading-[1.45] text-onyx/72">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProcessInstrument({ type }: { type: Stage["artifact"] }) {
  if (type === "scope") return <ScopeMap />;
  if (type === "demo") return <DemoNotes />;
  if (type === "report") return <OptimizationReport />;
  return <ProblemBrief />;
}

function InstrumentShell({
  title,
  meta,
  children,
}: {
  title: string;
  meta: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border border-onyx/24 bg-white p-5 sm:p-6">
      <div className="flex items-center justify-between gap-5 border-b border-onyx/18 pb-4">
        <h4 className="text-[12px] font-black uppercase tracking-[0.08em]">{title}</h4>
        <span className="text-[10px] font-bold text-onyx/48">{meta}</span>
      </div>
      {children}
    </div>
  );
}

function ProblemBrief() {
  return (
    <InstrumentShell title="Problem brief" meta="Working document">
      <div className="grid gap-6 pt-5 sm:grid-cols-[0.7fr_1.3fr]">
        <dl className="space-y-3 text-[11px]">
          <div><dt className="text-onyx/48">Project</dt><dd className="mt-1 font-bold">Operations reset</dd></div>
          <div><dt className="text-onyx/48">Owner</dt><dd className="mt-1 font-bold">Founder + Arup</dd></div>
          <div><dt className="text-onyx/48">Focus</dt><dd className="mt-1 font-bold text-ember-deep">One useful release</dd></div>
        </dl>
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.08em]">Problem statement</p>
          <p className="mt-3 text-[12px] font-medium leading-[1.55] text-onyx/68">
            The work crosses too many tools and owners. Decisions arrive late,
            and nobody has one reliable view of progress.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {["Clear owner", "Visible progress", "Fewer handoffs"].map((tag) => (
              <span key={tag} className="border border-ember/35 bg-ember/8 px-2 py-1 text-[10px] font-bold">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </InstrumentShell>
  );
}

function ScopeMap() {
  return (
    <InstrumentShell title="Scope map" meta="Approved route">
      <div className="grid grid-cols-[0.8fr_1.2fr] items-center gap-5 pt-6">
        <div className="border border-onyx bg-onyx px-3 py-4 text-center text-[10px] font-black text-bone">
          Business outcome
        </div>
        <div className="space-y-3 border-l border-onyx/24 pl-5">
          {["01 · Foundation", "02 · Build", "03 · Launch"].map((item, index) => (
            <div key={item} className="relative border border-onyx/22 px-3 py-3 text-[11px] font-bold">
              <span className="absolute -left-5 top-1/2 h-px w-5 bg-onyx/30" />
              {item}
              <span className={index === 2 ? "mt-2 block text-[9px] text-ember-deep" : "mt-2 block text-[9px] text-onyx/45"}>
                {index === 0 ? "Scope + system" : index === 1 ? "Working release" : "Measure + improve"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </InstrumentShell>
  );
}

function DemoNotes() {
  return (
    <InstrumentShell title="Demo notes" meta="Week 03">
      <div className="space-y-5 pt-5">
        {[
          ["What moved", "Core journey works end to end."],
          ["Decision", "Launch the simple path first."],
          ["Next", "Instrument conversion and remove friction."],
        ].map(([label, copy], index) => (
          <div key={label} className="grid grid-cols-[auto_1fr] gap-3 border-b border-onyx/12 pb-4 last:border-0 last:pb-0">
            <span className={index === 1 ? "mt-0.5 flex h-5 w-5 items-center justify-center bg-ember text-white" : "mt-0.5 flex h-5 w-5 items-center justify-center border border-onyx/30"}>
              <Check className="h-3 w-3" />
            </span>
            <div><p className="text-[10px] font-black uppercase tracking-[0.08em]">{label}</p><p className="mt-1 text-[12px] text-onyx/65">{copy}</p></div>
          </div>
        ))}
      </div>
    </InstrumentShell>
  );
}

function OptimizationReport() {
  return (
    <InstrumentShell title="Optimization report" meta="After launch">
      <div className="pt-5">
        <div className="grid grid-cols-[1fr_auto_auto] gap-x-4 border-b border-onyx/16 pb-3 text-[10px] font-black uppercase tracking-[0.06em]">
          <span>Signal</span><span>Before</span><span>Now</span>
        </div>
        {[
          ["Response time", "2 days", "4 hrs"],
          ["Release cycle", "6 weeks", "9 days"],
          ["Manual steps", "14", "5"],
        ].map(([label, before, now]) => (
          <div key={label} className="grid grid-cols-[1fr_auto_auto] gap-x-4 border-b border-onyx/12 py-3 text-[11px]">
            <span className="font-bold">{label}</span><span className="text-onyx/48">{before}</span><span className="font-black text-ember-deep">{now}</span>
          </div>
        ))}
        <p className="mt-5 text-[10px] font-black uppercase tracking-[0.08em]">Next useful move</p>
        <p className="mt-2 text-[12px] font-medium text-onyx/66">Automate the remaining approval loop.</p>
      </div>
    </InstrumentShell>
  );
}

function OperatingRhythm() {
  const reduced = useReducedMotion();
  const shouldAnimate = useMotionReady() && !reduced;
  const headingReveal = useScrollReveal({ distance: 30, blur: 7 });
  const panelReveal = useScrollReveal({ delay: 0.08, distance: 30, blur: 6 });

  return (
    <section className="relative overflow-hidden bg-onyx py-24 text-bone lg:py-32">
      <div className="signal-contours-dark absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <motion.div {...headingReveal} className="grid gap-7 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <h2 className="max-w-[10ch] text-balance text-[clamp(3rem,6vw,5.4rem)] font-black leading-[0.91] tracking-[-0.04em]">
              The work stays visible.
            </h2>
            <p className="mt-6 max-w-[50ch] text-pretty text-[16px] font-medium leading-[1.6] text-bone/68">
              A steady rhythm. Clear signals. Decisions made while they still matter.
            </p>
          </div>
          <Link
            href="/contact"
            className="group inline-flex min-h-12 w-fit items-center gap-3 border border-bone/24 px-5 text-[13px] font-bold transition-colors hover:border-ember hover:bg-ember focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
          >
            Start the conversation
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        <motion.div {...panelReveal} className="mt-16 grid border-t border-bone/18 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="border-b border-bone/18 py-10 lg:border-b-0 lg:border-r lg:pr-12">
            <div className="relative">
              <div className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px bg-bone/18 md:left-0 md:right-0 md:top-[7px] md:h-px md:w-auto" />
              <motion.div
                aria-hidden="true"
                className="route-glow absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px origin-top bg-ember md:left-0 md:right-auto md:top-[7px] md:h-px md:w-full md:origin-left"
                initial={shouldAnimate ? { scaleY: 0 } : false}
                whileInView={shouldAnimate ? { scaleY: 1 } : undefined}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: motionEase }}
              />
              <div className="grid gap-9 pl-9 md:grid-cols-4 md:gap-5 md:pl-0">
                {RHYTHM.map((item, index) => (
                  <div key={item.label} className="relative md:pt-9">
                    <span className="route-glow absolute -left-[37px] top-0 h-4 w-4 rounded-full border-2 border-ember bg-onyx md:left-0 md:-translate-x-1/2 md:-translate-y-[0.5px]" />
                    <span className="text-[10px] font-bold text-ember">{String(index + 1).padStart(2, "0")}</span>
                    <h3 className="mt-3 text-[20px] font-black tracking-[-0.025em]">{item.label}</h3>
                    <p className="mt-3 max-w-[20ch] text-[12px] font-medium leading-[1.55] text-bone/60">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="py-10 lg:pl-12">
            <div className="flex items-center justify-between border-b border-bone/18 pb-4">
              <h3 className="text-[12px] font-black uppercase tracking-[0.1em]">Project status</h3>
              <span className="text-[10px] font-bold text-bone/48">Always current</span>
            </div>
            <div className="divide-y divide-bone/14">
              <StatusRow label="Problem and outcome agreed" state="Done" />
              <StatusRow label="Working release in progress" state="Active" />
              <StatusRow label="Demo and decision" state="Next" />
              <StatusRow label="Launch measurement" state="Next" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function StatusRow({ label, state }: { label: string; state: "Done" | "Active" | "Next" }) {
  return (
    <div className="grid min-h-16 grid-cols-[auto_1fr_auto] items-center gap-3 py-3">
      {state === "Done" ? (
        <span className="flex h-5 w-5 items-center justify-center bg-ember text-white"><Check className="h-3 w-3" /></span>
      ) : (
        <Circle className={state === "Active" ? "h-5 w-5 fill-ember text-ember" : "h-5 w-5 text-bone/30"} />
      )}
      <span className="text-[13px] font-bold text-bone/78">{label}</span>
      <span className={state === "Active" ? "text-[11px] font-black text-ember" : "text-[11px] font-bold text-bone/45"}>{state}</span>
    </div>
  );
}

function Deliverables() {
  const headingReveal = useScrollReveal({ distance: 28, blur: 6 });

  return (
    <section className="bg-bone py-24 text-onyx lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <motion.div {...headingReveal} className="grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-end">
          <h2 className="max-w-[12ch] text-balance text-[clamp(2.6rem,5.2vw,4.9rem)] font-black leading-[0.91] tracking-[-0.04em]">
            Every stage ends with something useful.
          </h2>
          <p className="max-w-[44ch] text-pretty text-[16px] font-medium leading-[1.65] text-onyx/66 lg:justify-self-end">
            The documents are not theatre. They keep the team aligned, preserve
            decisions, and make the next move obvious.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-5 lg:grid-cols-12 lg:grid-rows-2">
          <Deliverable label="Problem brief" note="The real problem, evidence, constraints, and definition of success." className="lg:col-span-5" index={0}>
            <ProblemBrief />
          </Deliverable>
          <Deliverable label="Scope map" note="The workstreams, dependencies, releases, and ownership model." className="lg:col-span-7" index={1}>
            <ScopeMap />
          </Deliverable>
          <Deliverable label="Live demo notes" note="What changed, what we learned, and what needs a decision." className="lg:col-span-7" index={2}>
            <DemoNotes />
          </Deliverable>
          <Deliverable label="Optimization report" note="The signal before, the signal now, and the next useful move." className="lg:col-span-5" index={3}>
            <OptimizationReport />
          </Deliverable>
        </div>
      </div>
    </section>
  );
}

function Deliverable({
  label,
  note,
  className,
  index,
  children,
}: {
  label: string;
  note: string;
  className?: string;
  index: number;
  children: React.ReactNode;
}) {
  const reveal = useScrollReveal({ delay: index * 0.05, distance: 24, blur: 5 });

  return (
    <motion.article {...reveal} className={className}>
      <div className="mb-5 flex items-start justify-between gap-6 border-t border-onyx/20 pt-4">
        <div>
          <h3 className="text-[18px] font-black tracking-[-0.02em]">{label}</h3>
          <p className="mt-2 max-w-[48ch] text-[12px] font-medium leading-[1.5] text-onyx/58">{note}</p>
        </div>
        <span className="text-[11px] font-black text-ember">{String(index + 1).padStart(2, "0")}</span>
      </div>
      {children}
    </motion.article>
  );
}

