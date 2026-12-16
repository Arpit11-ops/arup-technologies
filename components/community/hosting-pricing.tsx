import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import type { ReactNode } from "react";
import { HOSTING_PATH, HOSTING_PLANS, hostingInquiryHref, type HostingBilling } from "@/lib/hosting";
import styles from "./hosting-pricing.module.css";

/*
 * Adapted from Pricing Table by Mark Yo / karaUI on 21st.dev.
 * https://21st.dev/@my/components/pricing-table
 * Source: https://karaui.kamisama-v0.my.id/r/pricing-table.json
 * Copyright (c) 2026 Saurabh Chauhan (beUI, original work)
 * Copyright (c) 2026 kara (karaUI)
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */

const money = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function HostingPricing({
  showDetailsLink = false, billing = "monthly", billingControl,
}: { showDetailsLink?: boolean; billing?: HostingBilling; billingControl?: ReactNode }) {
  const yearly = billing === "yearly";
  return (
    <section id="hosting-plans" aria-labelledby="hosting-plans-title" className={styles.section}>
      <div className={styles.intro}>
        <div>
          <h2 id="hosting-plans-title">Hosting & website care plans</h2>
          <p>{yearly ? "Paid upfront for 12 months for one eligible website." : "Monthly pricing for one website."}</p>
        </div>
        {billingControl}
        {showDetailsLink && (
          <Link href={HOSTING_PATH} className={styles.detailsLink}>
            View hosting details <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        )}
      </div>
      <div className={styles.grid}>
        {HOSTING_PLANS.map((plan) => <PlanCard key={plan.id} plan={plan} billing={billing} />)}
      </div>
      {yearly ? (
        <div className={styles.terms}>
          <p>Prices are in INR before any applicable taxes. Savings are compared with 12 monthly payments.</p>
          <p>Monthly edit minutes expire at the end of each billing month. Yearly extras expire at the end of the paid term.</p>
          <p>We quote new pages, redesigns, copywriting and custom features separately. Domain registration and email are separate.</p>
        </div>
      ) : <p className={styles.terms}>Prices are in INR before any applicable taxes. Standard plans renew at the listed monthly rate.</p>}
    </section>
  );
}

function PlanCard({ plan, billing }: { plan: (typeof HOSTING_PLANS)[number]; billing: HostingBilling }) {
  const featured = "featured" in plan && plan.featured;
  const titleId = `hosting-${plan.id}-title`;
  const yearly = billing === "yearly";

  return (
    <article aria-labelledby={titleId} className={styles.card} data-featured={featured || undefined}>
      <div className={styles.cardHeader}>
        <h3 id={titleId}>{plan.name}</h3>
        {featured && <span className={styles.badge}>Recommended</span>}
      </div>
      <p className={styles.description}>{plan.description}</p>
      <p className={styles.price}>
        <strong>{money.format(yearly ? plan.yearly.price : plan.monthlyPrice)}</strong> <span>{yearly ? "/ year" : "/ month"}</span>
      </p>
      {yearly && (
        <p className={styles.yearlyBilling}>
          <span>Billed yearly</span> <strong>Save {money.format(plan.monthlyPrice * 12 - plan.yearly.price)}</strong>
        </p>
      )}
      <ul className={styles.features}>
        {plan.features.map((feature) => (
          <li key={feature}><Check size={16} aria-hidden="true" />{feature}</li>
        ))}
      </ul>
      {yearly && (
        <div className={styles.yearlyExtras}>
          <h4>Included with yearly billing</h4>
          <ul>
            {plan.yearly.extras.map(({ title, description }) => (
              <li key={title}><strong>{title}</strong><p>{description}</p></li>
            ))}
          </ul>
        </div>
      )}
      <Link href={hostingInquiryHref(plan.id, billing)} className={styles.enquiry}>
        Enquire about {plan.name} <ArrowUpRight size={17} aria-hidden="true" />
      </Link>
    </article>
  );
}
