import { CheckCircle2, RefreshCw, Sparkles, UsersRound } from "lucide-react";
import { BELIEFS } from "@/lib/content";

const operatingSystem = [
  {
    title: "One roster",
    body: BELIEFS[0].body,
    icon: UsersRound,
  },
  {
    title: "AI-assisted production",
    body: "We move faster with AI for exploration, production, and review support where it helps.",
    icon: Sparkles,
  },
  {
    title: "Human review",
    body: BELIEFS[1].body,
    icon: CheckCircle2,
  },
  {
    title: "Outcome iteration",
    body: "We measure what shipped, learn from the response, and keep improving the system.",
    icon: RefreshCw,
  },
];

export function Why() {
  return (
    <section id="why" className="relative scroll-mt-[72px] overflow-hidden bg-bone py-24 text-onyx sm:py-28 lg:py-32">
      <div className="signal-contours-light pointer-events-none absolute inset-0 opacity-70" />
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[0.4fr_0.6fr] lg:items-end">
          <h2 className="max-w-[12ch] text-balance text-[clamp(2.4rem,4.8vw,4.6rem)] font-black leading-[0.9] tracking-[-0.04em]">
            An operating system designed for outcomes.
          </h2>
          <p className="max-w-[52ch] text-[15px] leading-[1.65] text-ink-muted lg:justify-self-end">
            Arup works best when the messy middle is visible: strategy, production, review, and improvement stay connected instead of becoming four separate vendor conversations.
          </p>
        </div>

        <div className="relative mt-16">
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 120"
            preserveAspectRatio="none"
            className="absolute left-0 right-0 top-9 hidden h-24 text-ember lg:block"
          >
            <path
              d="M48 52 C178 14 260 100 378 52 S596 14 720 52 862 96 970 44"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {operatingSystem.map((item, index) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="relative border-t border-onyx/14 pt-7 lg:border-l lg:border-t-0 lg:px-8 lg:first:border-l-0 lg:first:pl-0"
                >
                  <div className="relative z-10 grid size-18 place-items-center rounded-full border border-onyx/22 bg-bone text-onyx">
                    <Icon className="h-7 w-7" strokeWidth={1.45} />
                  </div>
                  <div className="mt-8 flex items-baseline gap-4">
                    <span className="text-[12px] font-bold text-ember">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-balance text-[1.45rem] font-black leading-[1] tracking-[-0.03em]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-4 max-w-[31ch] text-[14px] leading-[1.65] text-ink-muted">
                    {item.body}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

