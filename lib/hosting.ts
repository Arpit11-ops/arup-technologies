export const HOSTING_PATH = "/hosting/";
export const HOSTING_SERVICE = { slug: "hosting", name: "Website hosting and care" } as const;
export const HOSTING_BILLING_INTERVALS = ["monthly", "yearly"] as const;
export type HostingBilling = (typeof HOSTING_BILLING_INTERVALS)[number];
export const HOSTING_RENEWAL_OPTIONS = ["Within 30 days", "31–60 days", "More than 60 days", "Not sure"] as const;

type HostingPlan = {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number;
  featured?: boolean;
  features: readonly string[];
  yearly: {
    price: number;
    extras: readonly { title: string; description: string }[];
  };
};

export const HOSTING_PLANS = [
  {
    id: "static-hosting",
    name: "Static Hosting",
    description: "For landing pages and simple brochure sites.",
    monthlyPrice: 499,
    features: [
      "Hosting for one static website",
      "SSL and uptime monitoring",
      "Daily off-server backups kept for 7 days",
      "Hosting and DNS support",
    ],
    yearly: {
      price: 5489,
      extras: [
        {
          title: "One scheduled 20-minute refresh",
          description: "Update opening hours, swap in a supplied photo, or fix a link on an existing page. The 20 minutes cover the edit, redeployment and a quick live check. Arup needs access to the source and deployment setup.",
        },
      ],
    },
  },
  {
    id: "website-care",
    name: "Website Care",
    description: "For small businesses that need help keeping their site current.",
    monthlyPrice: 1499,
    featured: true,
    features: [
      "Hosting, SSL and uptime monitoring",
      "Daily off-server backups kept for 14 days",
      "Supported WordPress updates and form checks",
      "20 minutes of small edits each month",
    ],
    yearly: {
      price: 16489,
      extras: [
        {
          title: "Two site health checks around months 3 and 9",
          description: "We check backup freshness, spot-check key links, test delivery from one existing enquiry form and flag obvious mobile issues. You get a short recap after each check.",
        },
        {
          title: "30 extra edit minutes for the year",
          description: "Use them together or across requests, in addition to the 20 minutes included each month.",
        },
      ],
    },
  },
  {
    id: "business-care",
    name: "Business Care",
    description: "For lead-generating sites that need more time and priority support.",
    monthlyPrice: 2999,
    features: [
      "Hosting, SSL and uptime monitoring",
      "Daily off-server backups kept for 30 days",
      "Updates, form checks and staging where supported",
      "60 minutes of small edits each month",
      "Priority support during business hours",
    ],
    yearly: {
      price: 32989,
      extras: [
        {
          title: "Four quarterly enquiry reviews",
          description: "On one priority page, we test the main call to action, mobile view and delivery from the existing enquiry form. Each recap includes the top recommended fix.",
        },
        {
          title: "60 extra minutes for the year",
          description: "Use them for approved small fixes to existing site elements or toward labour on a supported, pre-quoted migration. This time is in addition to the 60 minutes included each month. We get your approval for any migration cost beyond the included time.",
        },
      ],
    },
  },
] as const satisfies readonly HostingPlan[];

export const HOSTING_INQUIRY_OPTIONS = HOSTING_BILLING_INTERVALS.flatMap((billing) =>
  HOSTING_PLANS.map(({ id, name }) => {
    const label = billing === "yearly" ? `${name} (yearly)` : name;
    return { id, billing, label, value: `${HOSTING_SERVICE.name} — ${label}` };
  }),
);

export function hostingInquiryHref(planId?: (typeof HOSTING_PLANS)[number]["id"], billing: HostingBilling = "monthly") {
  const query = new URLSearchParams({ service: HOSTING_SERVICE.slug });
  if (planId) query.set("plan", planId);
  if (billing === "yearly") query.set("billing", billing);
  return `/contact/?${query}#project-brief`;
}
