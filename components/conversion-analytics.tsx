"use client";

import { useEffect } from "react";
import { sendGAEvent } from "@next/third-parties/google";

export function ConversionAnalytics() {
  useEffect(() => {
    function trackContactClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;

      const link = event.target.closest("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;

      const method = link.hasAttribute("data-booking-cta")
        ? "calendar"
        : link.hostname === "wa.me"
          ? "whatsapp"
          : link.protocol === "mailto:"
            ? "email"
            : null;

      if (!method) return;

      const serviceSlug = link.dataset.serviceSlug;
      const params = {
        contact_method: method,
        page_path: window.location.pathname,
        ...(serviceSlug && { service_slug: serviceSlug }),
      };
      sendGAEvent("event", "contact_click", params);
      if (link.hasAttribute("data-discovery-call")) {
        sendGAEvent("event", "book_call_click", params);
      }
    }

    document.addEventListener("click", trackContactClick);
    return () => document.removeEventListener("click", trackContactClick);
  }, []);

  return null;
}
