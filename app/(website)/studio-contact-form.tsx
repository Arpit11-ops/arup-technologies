"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { useContactForm } from "@/components/contact";
import { HOSTING_BILLING_INTERVALS, HOSTING_INQUIRY_OPTIONS, HOSTING_RENEWAL_OPTIONS, HOSTING_SERVICE } from "@/lib/hosting";
import { SERVICES } from "@/lib/services";
import styles from "./studio-inner.module.css";
import studio from "./studio.module.css";

const defaultService = "Not sure yet";

export function StudioContactForm() {
  const [service, setService] = useState(defaultService);
  const renewalLabel = useId();
  const { handleSubmit, state, isSubmitting } = useContactForm(() => setService(defaultService));
  const isHostingInquiry = service === HOSTING_SERVICE.name || HOSTING_INQUIRY_OPTIONS.some((option) => option.value === service);

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const requested = query.get("service");
    if (requested === HOSTING_SERVICE.slug) {
      const planId = query.get("plan");
      const billing = query.get("billing") === "yearly" ? "yearly" : "monthly";
      const plan = HOSTING_INQUIRY_OPTIONS.find((option) => option.id === planId && option.billing === billing);
      setService(plan?.value ?? HOSTING_SERVICE.name);
      return;
    }

    const service = SERVICES.find(({ slug }) => slug === requested);
    if (service) setService(service.name);
  }, []);

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label className={styles.spamField} aria-hidden="true">Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <label>Your name <input name="name" required autoComplete="name" /></label>
      <label>Work email <input name="email" type="email" required autoComplete="email" /></label>
      <label>Company <input name="company" autoComplete="organization" /></label>
      <label>What do you need?
        <select name="service" value={service} onChange={(event) => setService(event.target.value)}>
          <option>{defaultService}</option>
          {SERVICES.map(({ slug, name }) => <option key={slug}>{name}</option>)}
          <option>{HOSTING_SERVICE.name}</option>
          {HOSTING_BILLING_INTERVALS.map((billing) => (
            <optgroup key={billing} label={billing === "yearly" ? "Yearly hosting plans" : "Hosting plans"}>
              {HOSTING_INQUIRY_OPTIONS.filter((option) => option.billing === billing).map(({ id, label, value }) => (
                <option key={id} value={value}>{label}</option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>
      {isHostingInquiry && (
        <label className={styles.formWide}>
          <span id={renewalLabel}>When does your current hosting renew? (optional)</span>
          <select name="hostingRenewal" defaultValue="" aria-labelledby={renewalLabel}>
            <option value="">Select a timeframe</option>
            {HOSTING_RENEWAL_OPTIONS.map((option) => <option key={option}>{option}</option>)}
          </select>
        </label>
      )}
      <label className={styles.formWide}>Tell us about the project <textarea name="message" required maxLength={5000} rows={5} /></label>
      <button type="submit" disabled={isSubmitting} className={`${studio.primaryButton} ${styles.formWide}`}>
        {isSubmitting ? "Sending…" : "Send project inquiry"}<ArrowUpRight size={17} aria-hidden="true" />
      </button>
      {state && <p role="status" className={`${styles.formWide} ${styles.formStatus}`}>{state.message}</p>}
    </form>
  );
}
