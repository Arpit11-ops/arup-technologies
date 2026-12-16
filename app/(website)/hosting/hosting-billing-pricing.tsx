"use client";

import { useState } from "react";
import { HostingPricing } from "@/components/community/hosting-pricing";
import { HOSTING_BILLING_INTERVALS, type HostingBilling } from "@/lib/hosting";
import styles from "./hosting.module.css";

export function HostingBillingPricing() {
  const [billing, setBilling] = useState<HostingBilling>("monthly");

  return (
    <HostingPricing
      billing={billing}
      billingControl={(
        <fieldset className={styles.billingToggle}>
          <legend className="sr-only">Billing interval</legend>
          {HOSTING_BILLING_INTERVALS.map((interval) => (
            <label key={interval}>
              <input
                type="radio"
                name="hosting-billing"
                value={interval}
                checked={billing === interval}
                onChange={() => setBilling(interval)}
                className="sr-only"
              />
              <span>{interval === "monthly" ? "Monthly" : "Yearly"}</span>
            </label>
          ))}
        </fieldset>
      )}
    />
  );
}
