"use client";

import { type FormEvent, useState } from "react";
import { sendGAEvent } from "@next/third-parties/google";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Clock3,
  Globe,
  Mail,
  MessageCircle,
} from "lucide-react";
import { HOSTING_INQUIRY_OPTIONS, HOSTING_RENEWAL_OPTIONS, HOSTING_SERVICE } from "@/lib/hosting";
import { SERVICES } from "@/lib/services";
import { CONTACT_EMAIL, WHATSAPP_HREF, cn } from "@/lib/utils";
import {
  motionEase,
  useMotionReady,
  useScrollReveal,
} from "./motion-primitives";
import { RouteSignal } from "./route-signal";

const PROJECT_GOALS = [
  "More qualified leads",
  "Ship a product",
  "Fix conversion",
  "Automate operations",
] as const;

type ContactState = { ok: boolean; message: string } | null;

export function useContactForm(onSuccess?: () => void) {
  const [state, setState] = useState<ContactState>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const reduced = useReducedMotion();
  const shouldAnimate = useMotionReady() && !reduced;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const company = String(formData.get("company") ?? "").trim();
    const selectedService = String(
      formData.get("service") ?? "Not specified",
    ).trim();
    const hostingPlan = HOSTING_INQUIRY_OPTIONS.find(({ value }) => value === selectedService);
    const isHostingInquiry = Boolean(hostingPlan) || selectedService === HOSTING_SERVICE.name;
    const service = hostingPlan?.billing === "monthly" ? `${selectedService} (monthly)` : selectedService;
    const renewal = isHostingInquiry
      ? HOSTING_RENEWAL_OPTIONS.find((option) => option === formData.get("hostingRenewal"))
      : undefined;
    const goals = String(formData.get("goals") ?? "").trim();
    const timeline = renewal ? `Hosting renewal: ${renewal}` : String(formData.get("timeline") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    if (!name || !email || !message) {
      setState({
        ok: false,
        message: "Please enter your name, email, and project details.",
      });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setState({
        ok: false,
        message:
          "Email address needs a valid format, such as name@company.com.",
      });
      return;
    }

    setIsSubmitting(true);
    setState(null);

    try {
      const response = await fetch("/api/contact.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company,
          service,
          goals,
          timeline,
          message,
          website: String(formData.get("website") ?? ""),
        }),
      });
      const result = (await response.json().catch(() => null)) as {
        message?: string;
      } | null;

      if (!response.ok) {
        throw new Error(
          result?.message ??
            "We could not send your inquiry. Please try again or use WhatsApp.",
        );
      }

      form.reset();
      const serviceSlug = isHostingInquiry ? HOSTING_SERVICE.slug : SERVICES.find(({ name }) => name === selectedService)?.slug;
      sendGAEvent("event", "generate_lead", {
        method: "contact_form",
        page_path: window.location.pathname,
        ...(serviceSlug && { service_slug: serviceSlug }),
      });
      onSuccess?.();
      setState({
        ok: true,
        message:
          result?.message ??
          "Your inquiry has been sent. We will reply within one business day.",
      });
    } catch (error) {
      setState({
        ok: false,
        message:
          error instanceof Error
            ? error.message
            : "We could not send your inquiry. Please try again or use WhatsApp.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return { handleSubmit, isSubmitting, shouldAnimate, state };
}

/**
 * Component-library donors:
 * - Aura "Responsive Tailwind Contact Section with CTA & Social Links"
 *   (1B7D6F), MCP id 1777. Adapted: oversized contact headline and
 *   responsive channel columns.
 * - Aura "Project Inquiry Contact Form Card" (41B4AD), MCP id 151.
 *   Adapted: selectable services, goal chips, and response expectation.
 * - Aura "Responsive Project Inquiry Contact Form" (320EFD), MCP id 678.
 *   Adapted: practical two-column inquiry structure and project-detail flow.
 * - Aura "Responsive Contact Info Bar with Status Badge" (B023783),
 *   MCP id 1826. Adapted: compact channel, response, and location summary.
 */
export function StandaloneContact() {
  const [selectedService, setSelectedService] = useState("");
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const { handleSubmit, isSubmitting, shouldAnimate, state } = useContactForm(
    () => {
      setSelectedService("");
      setSelectedGoals([]);
    },
  );
  const heroReveal = useScrollReveal({ distance: 30, blur: 7 });
  const channelsReveal = useScrollReveal({ delay: 0.08, distance: 24 });
  const formReveal = useScrollReveal({ distance: 34, blur: 7 });

  function toggleGoal(goal: string) {
    setSelectedGoals((current) =>
      current.includes(goal)
        ? current.filter((item) => item !== goal)
        : [...current, goal],
    );
  }

  return (
    <div id="contact">
      <section className="relative overflow-hidden bg-onyx text-bone">
        <RouteSignal className="route-glow absolute -right-28 top-24 hidden h-32 w-[52vw] text-ember lg:block" />
        <div className="relative mx-auto flex min-h-[680px] max-w-[1440px] flex-col justify-between px-5 py-16 sm:px-8 sm:py-20 lg:min-h-[760px] lg:px-12 lg:py-24">
          <motion.div {...heroReveal}>
            <h1 className="max-w-[11ch] text-balance text-[clamp(3.4rem,8vw,5.5rem)] font-black leading-[0.89] tracking-[-0.04em]">
              Tell us what needs to move.
            </h1>
            <p className="mt-8 max-w-[48ch] text-pretty text-[17px] font-medium leading-[1.65] text-bone/72">
              Bring the messy version. A rough idea, a campaign that stalled,
              or a workflow held together by spreadsheets. We will help you
              find the next useful move.
            </p>
          </motion.div>

          <motion.div
            {...channelsReveal}
            className="mt-20 grid border-y border-bone/18 md:grid-cols-3"
          >
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-36 flex-col justify-between border-b border-bone/18 py-6 text-bone transition-colors hover:text-ember focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ember md:border-b-0 md:border-r md:px-7 md:first:pl-0"
            >
              <span className="flex items-center gap-3 text-[13px] font-bold">
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </span>
              <span className="flex items-end justify-between gap-4">
                <span className="max-w-[20ch] text-[22px] font-bold leading-tight">
                  Fastest route to the team
                </span>
                <ArrowRight className="mb-1 h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
              </span>
            </a>

            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="group flex min-h-36 flex-col justify-between border-b border-bone/18 py-6 text-bone transition-colors hover:text-ember focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ember md:border-b-0 md:border-r md:px-7"
            >
              <span className="flex items-center gap-3 text-[13px] font-bold">
                <Mail className="h-4 w-4" />
                Email
              </span>
              <span className="flex items-end justify-between gap-4">
                <span className="break-all text-[18px] font-bold leading-tight sm:text-[20px]">
                  {CONTACT_EMAIL}
                </span>
                <ArrowRight className="mb-1 h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
              </span>
            </a>

            <div className="flex min-h-36 flex-col justify-between py-6 md:pl-7">
              <span className="flex items-center gap-3 text-[13px] font-bold text-bone">
                <Globe className="h-4 w-4 text-ember" />
                Availability
              </span>
              <p className="max-w-[22ch] text-[22px] font-bold leading-tight text-bone">
                Working remotely worldwide
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section
        aria-labelledby="project-brief-heading"
        className="bg-bone py-20 lg:py-28"
      >
        <motion.div
          {...formReveal}
          className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12"
        >
          <div className="grid gap-14 lg:grid-cols-[0.62fr_1.38fr] lg:gap-20">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <h2
                id="project-brief-heading"
                className="max-w-[10ch] text-balance text-[clamp(2.8rem,5vw,4.8rem)] font-black leading-[0.93] tracking-[-0.04em] text-onyx"
              >
                Bring the messy version.
              </h2>
              <p className="mt-7 max-w-[40ch] text-pretty text-[16px] font-medium leading-[1.65] text-ink-muted">
                A few honest lines are enough. Pick what you know and leave the
                rest open. The first conversation is free.
              </p>
              <p className="mt-5 max-w-[36ch] text-[14px] font-bold leading-[1.55] text-onyx">
                No pitch deck. No mailing list. No account-manager relay race.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="grid gap-12 border-t border-onyx/18 pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0"
            >
              <SpamTrap />
              <fieldset>
                <legend className="text-[13px] font-bold text-onyx">
                  What needs attention?
                </legend>
                <p className="mt-2 text-[13px] leading-relaxed text-ink-muted">
                  Pick one if you know. “Not sure yet” is a valid brief.
                </p>
                <input
                  type="hidden"
                  name="service"
                  value={selectedService}
                />
                <div className="mt-5 grid border-t border-onyx/18 sm:grid-cols-2">
                  {[...SERVICES.map((service) => service.name), "Not sure yet"].map(
                    (service, index) => {
                      const active = selectedService === service;
                      const isLeftColumn = index % 2 === 0;

                      return (
                        <button
                          key={service}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setSelectedService(service)}
                          className={cn(
                            "group flex min-h-16 items-center justify-between gap-4 border-b border-onyx/18 px-0 py-4 text-left text-[15px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ember sm:px-5",
                            isLeftColumn && "sm:border-r sm:pl-0",
                            active
                              ? "bg-onyx text-bone sm:px-5 sm:pl-5"
                              : "text-onyx hover:text-ember",
                          )}
                        >
                          <span>{service}</span>
                          <span
                            aria-hidden="true"
                            className={cn(
                              "h-2.5 w-2.5 shrink-0 rounded-full border transition-colors",
                              active
                                ? "border-ember bg-ember"
                                : "border-onyx/35 group-hover:border-ember",
                            )}
                          />
                        </button>
                      );
                    },
                  )}
                </div>
              </fieldset>

              <fieldset>
                <legend className="text-[13px] font-bold text-onyx">
                  What should change?
                </legend>
                <p className="mt-2 text-[13px] leading-relaxed text-ink-muted">
                  Choose as many as apply.
                </p>
                <input
                  type="hidden"
                  name="goals"
                  value={selectedGoals.join(", ")}
                />
                <div className="mt-5 flex flex-wrap gap-3">
                  {PROJECT_GOALS.map((goal) => {
                    const active = selectedGoals.includes(goal);

                    return (
                      <button
                        key={goal}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleGoal(goal)}
                        className={cn(
                          "inline-flex min-h-11 items-center rounded-full border px-5 text-[13px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-bone",
                          active
                            ? "border-onyx bg-onyx text-bone"
                            : "border-onyx/22 text-onyx hover:border-ember hover:text-ember",
                        )}
                      >
                        {goal}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div className="grid gap-8 sm:grid-cols-2">
                <Field
                  label="Your name"
                  name="name"
                  required
                  autoComplete="name"
                />
                <Field
                  label="Work email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                />
                <Field
                  label="Company, if relevant"
                  name="company"
                  autoComplete="organization"
                />
                <label className="grid gap-2">
                  <span className="text-[12px] font-bold text-onyx/65">
                    When do you want to move?
                  </span>
                  <select
                    name="timeline"
                    defaultValue=""
                    className="h-13 rounded-none border-0 border-b border-onyx/25 bg-transparent px-0 text-[16px] font-bold text-onyx outline-none transition-colors focus:border-ember focus:ring-0"
                  >
                    <option value="">No fixed timeline</option>
                    <option value="As soon as possible">
                      As soon as possible
                    </option>
                    <option value="Within 1–2 months">
                      Within 1–2 months
                    </option>
                    <option value="Within 3–6 months">
                      Within 3–6 months
                    </option>
                  </select>
                </label>
              </div>

              <label className="grid gap-2">
                <span className="text-[12px] font-bold text-onyx/65">
                  What is stuck? <span className="text-ember">*</span>
                </span>
                <textarea
                  name="message"
                  required
                  maxLength={5000}
                  rows={6}
                  placeholder="What is happening now, and what would a useful result look like?"
                  className="min-h-44 resize-y rounded-none border border-onyx/22 bg-transparent px-4 py-4 text-[16px] font-medium leading-[1.6] text-onyx outline-none transition-colors placeholder:text-onyx/50 focus:border-ember focus:ring-0"
                />
              </label>

              <div className="flex flex-col gap-5 border-t border-onyx/18 pt-7 sm:flex-row sm:items-center sm:justify-between">
                <p className="flex items-center gap-2 text-[12px] font-medium text-ink-muted">
                  <Clock3 className="h-4 w-4 text-ember" />
                  We reply personally, usually within one business day.
                </p>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group inline-flex min-h-13 items-center justify-center gap-3 rounded-[4px] bg-onyx px-7 text-[14px] font-bold text-bone transition-colors hover:bg-ember focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-bone disabled:cursor-wait disabled:bg-onyx/60"
                >
                  {isSubmitting ? "Sending inquiry…" : "Send project inquiry"}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>

              {state && (
                <motion.p
                  role="status"
                  aria-live="polite"
                  initial={shouldAnimate ? { opacity: 0, y: 8 } : false}
                  animate={
                    shouldAnimate ? { opacity: 1, y: 0 } : undefined
                  }
                  transition={{ duration: 0.3, ease: motionEase }}
                  className={cn(
                    "text-[14px] font-bold",
                    state.ok ? "text-ember-deep" : "text-red-700",
                  )}
                >
                  {state.message}
                </motion.p>
              )}
            </form>
          </div>
        </motion.div>
      </section>

      <section
        aria-label="Contact options"
        className="border-y border-bone/16 bg-graphite text-bone"
      >
        <div className="mx-auto flex max-w-[1440px] flex-col divide-y divide-bone/16 px-5 sm:px-8 lg:flex-row lg:divide-x lg:divide-y-0 lg:px-12">
          <div className="flex min-h-24 flex-1 items-center gap-3 py-5 lg:pr-8">
            <MessageCircle className="h-5 w-5 text-ember" />
            <div>
              <p className="text-[13px] font-bold">WhatsApp is fastest</p>
              <p className="mt-1 text-[12px] text-bone/68">
                Best for a quick first conversation
              </p>
            </div>
          </div>
          <div className="flex min-h-24 flex-1 items-center gap-3 py-5 lg:px-8">
            <Mail className="h-5 w-5 text-ember" />
            <div>
              <p className="text-[13px] font-bold">Email keeps the detail</p>
              <p className="mt-1 text-[12px] text-bone/68">
                Best for links, context, and a written trail
              </p>
            </div>
          </div>
          <div className="flex min-h-24 flex-1 items-center gap-3 py-5 lg:pl-8">
            <Globe className="h-5 w-5 text-ember" />
            <div>
              <p className="text-[13px] font-bold">
                Working remotely worldwide
              </p>
              <p className="mt-1 text-[12px] text-bone/68">
                One team across product, growth, and automation
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function EmbeddedContact({ prompt }: { prompt?: string } = {}) {
  const { handleSubmit, isSubmitting, shouldAnimate, state } = useContactForm();
  const titleReveal = useScrollReveal({ distance: 32, blur: 8 });
  const detailsReveal = useScrollReveal({ delay: 0.08, distance: 26 });
  const formReveal = useScrollReveal({
    delay: 0.1,
    distance: 36,
    blur: 8,
  });

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-bone py-24 lg:py-32"
    >
      <RouteSignal className="route-glow absolute -right-20 top-20 hidden h-28 w-[42vw] text-ember lg:block" />
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <motion.h2
          {...titleReveal}
          className="max-w-[13ch] text-balance text-[clamp(2.8rem,6vw,5.2rem)] font-black leading-[0.89] tracking-[-0.04em] text-onyx"
        >
          Tell us what needs to move.
        </motion.h2>

        <div className="mt-16 grid gap-14 border-t border-onyx/15 pt-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <motion.div
            {...detailsReveal}
            className="flex flex-col justify-between gap-12"
          >
            <div>
              <p className="max-w-[43ch] text-[17px] leading-[1.62] text-onyx/66">
                {prompt ?? "Bring the messy version. A rough idea, an underperforming campaign, a spreadsheet that became a product, or a stack that stopped talking to itself."}
              </p>
              <p className="mt-5 max-w-[43ch] text-[15px] font-bold leading-[1.55] text-onyx">
                The first conversation is free. No pitch deck and no
                account-manager handoff.
              </p>
            </div>

            <div className="border-y border-onyx/15">
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-20 items-center justify-between border-b border-onyx/15 py-4 text-onyx transition-colors hover:text-ember"
              >
                <span className="flex items-center gap-3 text-[15px] font-bold">
                  <MessageCircle className="h-5 w-5" />
                  WhatsApp
                </span>
                <span className="flex items-center gap-3 text-[13px] text-onyx/55 group-hover:text-ember">
                  Usually under an hour
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="group flex min-h-20 items-center justify-between py-4 text-onyx transition-colors hover:text-ember"
              >
                <span className="flex items-center gap-3 text-[15px] font-bold">
                  <Mail className="h-5 w-5" />
                  Email
                </span>
                <span className="flex items-center gap-3 text-[13px] text-onyx/55 group-hover:text-ember">
                  {CONTACT_EMAIL}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </a>
            </div>
          </motion.div>

          <motion.form
            {...formReveal}
            onSubmit={handleSubmit}
            noValidate
            className="grid gap-x-7 gap-y-8 border-l-0 border-onyx/15 lg:border-l lg:pl-12"
          >
            <SpamTrap />
            <div className="grid gap-8 sm:grid-cols-2">
              <Field
                label="Your name"
                name="name"
                required
                autoComplete="name"
              />
              <Field
                label="Work email"
                name="email"
                type="email"
                required
                autoComplete="email"
              />
            </div>

            <label className="grid gap-2">
              <span className="text-[12px] font-bold text-onyx/60">
                What do you need?
              </span>
              <select
                name="service"
                defaultValue=""
                className="h-13 rounded-none border-0 border-b border-onyx/25 bg-transparent px-0 text-[16px] font-bold text-onyx outline-none transition-colors focus:border-ember focus:ring-0"
              >
                <option value="" disabled>
                  Choose a service
                </option>
                {SERVICES.map((service) => (
                  <option key={service.slug} value={service.slug}>
                    {service.name}
                  </option>
                ))}
                <option value="not-sure">Not sure yet</option>
              </select>
            </label>

            <label className="grid gap-2">
              <span className="text-[12px] font-bold text-onyx/60">
                What is stuck?
              </span>
              <textarea
                name="message"
                required
                maxLength={5000}
                rows={5}
                placeholder="A few honest lines are enough."
                className="resize-y rounded-none border-0 border-b border-onyx/25 bg-transparent px-0 py-3 text-[16px] font-medium leading-[1.55] text-onyx outline-none transition-colors placeholder:text-onyx/45 focus:border-ember focus:ring-0"
              />
            </label>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={isSubmitting}
                className="group inline-flex min-h-13 items-center justify-center gap-3 rounded-[4px] bg-onyx px-7 text-[14px] font-bold text-bone transition-colors hover:bg-ember focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-bone disabled:cursor-wait disabled:bg-onyx/60"
              >
                {isSubmitting ? "Sending inquiry…" : "Send inquiry"}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <span className="text-[12px] text-onyx/50">
                We reply personally. No mailing list.
              </span>
            </div>

            {state && (
              <motion.p
                role="status"
                aria-live="polite"
                initial={shouldAnimate ? { opacity: 0, y: 8 } : false}
                animate={shouldAnimate ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: 0.3, ease: motionEase }}
                className={cn(
                  "text-[14px] font-bold",
                  state.ok ? "text-ember-deep" : "text-red-700",
                )}
              >
                {state.message}
              </motion.p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <label className="grid gap-2">
      <span className="text-[12px] font-bold text-onyx/65">
        {label}
        {required && <span className="text-ember"> *</span>}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        maxLength={type === "email" ? 254 : 120}
        className="h-13 rounded-none border-0 border-b border-onyx/25 bg-transparent px-0 text-[16px] font-bold text-onyx outline-none transition-colors focus:border-ember focus:ring-0"
      />
    </label>
  );
}

function SpamTrap() {
  return (
    <div className="absolute -left-[9999px]" aria-hidden="true">
      <label>
        Leave this field empty
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
        />
      </label>
    </div>
  );
}
