import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowUpRight, Plus } from "lucide-react";
import { StructuredData } from "@/components/structured-data";
import { HOSTING_BILLING_INTERVALS, HOSTING_PATH, HOSTING_PLANS, hostingInquiryHref } from "@/lib/hosting";
import { breadcrumbData, siteMetadata } from "@/lib/site-metadata";
import { SITE_URL } from "@/lib/utils";
import { studioServiceHref } from "../studio-links";
import studio from "../studio.module.css";
import { HostingBillingPricing } from "./hosting-billing-pricing";
import styles from "./hosting.module.css";

const title = "Managed Website Hosting & Care in India | Arup Technologies";
const description = "Managed website hosting for Indian businesses from ₹499/month. Compare plans for static sites and WordPress care with backups, updates, and direct support.";

export const metadata = siteMetadata({
  path: HOSTING_PATH,
  title,
  description,
  image: { src: "/brand/social-preview.jpg", alt: "Arup Technologies digital studio" },
});

const questions = [
  {
    question: "Can you move my existing website?",
    answer: "Yes, if your site is on a supported platform. Share your URL and current host so we can check the setup and quote the migration. On yearly Business Care, you can apply the 60 extra minutes toward labour on a supported, pre-quoted migration. We get your approval for any cost beyond the included time before going ahead.",
  },
  {
    question: "Which sites can you host?",
    answer: "Static Hosting is for HTML sites and static exports, including static Next.js sites. Website Care and Business Care cover approved business sites, including supported WordPress setups. We scope WooCommerce, server-rendered apps and SaaS separately.",
  },
  {
    question: "What counts as a small website edit?",
    answer: "Small edits include changing opening hours, replacing a supplied photo or updating a link on an existing page. Website Care includes 20 minutes per billing month and Business Care includes 60. These minutes expire each billing month. Yearly Static Hosting includes one scheduled 20-minute refresh covering the edit, redeployment and live check, with access to the source and deployment setup. Yearly Website Care adds 30 minutes you can use together or across requests. Yearly Business Care adds 60 minutes for approved small fixes or supported, pre-quoted migration labour. Yearly extras expire at the end of the paid term. We quote new pages, redesigns, copywriting and custom features separately.",
  },
  {
    question: "Can I buy domain registration or email with hosting?",
    answer: "Keep your domain in your own registrar account. We help connect your domain to your site and can scope registration or business email separately if you need it.",
  },
  {
    question: "Do I need hosting for my Shopify store?",
    answer: "Your Shopify subscription already includes storefront hosting. We can help with store updates and theme work through our Shopify development service.",
  },
];

export default function HostingPage() {
  return (
    <>
      <StructuredData data={breadcrumbData([{ name: "Home", path: "/" }, { name: "Website Hosting & Care", path: HOSTING_PATH }])} />
      <StructuredData data={{
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Managed Website Hosting & Care",
        description,
        url: `${SITE_URL}${HOSTING_PATH}`,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: { "@type": "Country", name: "India" },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Monthly and yearly website hosting and care plans",
          itemListElement: HOSTING_PLANS.flatMap((plan) => HOSTING_BILLING_INTERVALS.map((billing) => ({
            "@type": "Offer",
            name: `${plan.name} (${billing})`,
            itemOffered: { "@type": "Service", name: plan.name, description: plan.description },
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: billing === "yearly" ? plan.yearly.price : plan.monthlyPrice,
              priceCurrency: "INR",
              billingDuration: billing === "yearly" ? "P1Y" : "P1M",
              unitText: billing === "yearly" ? "per website per year" : "per website per month",
              valueAddedTaxIncluded: false,
            },
          }))),
        },
      }} />

      <header className={`${styles.container} ${styles.hero}`}>
        <Link href={studioServiceHref("websites")} className={styles.back}>
          <ArrowLeft size={16} aria-hidden="true" /> Website development
        </Link>
        <div className={styles.heroBody}>
          <h1>Managed hosting & website care</h1>
          <div>
            <p>Hosting for business websites in India. We take care of SSL, monitoring and daily backups, with plans for WordPress updates and small edits when you need them.</p>
            <div className={styles.actions}>
              <a href="#hosting-plans" className={studio.primaryButton}>See the plans <ArrowDown size={17} aria-hidden="true" /></a>
              <Link href={hostingInquiryHref()} className={styles.textLink}>Send an enquiry <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </header>

      <HostingBillingPricing />

      <section className={`${styles.container} ${styles.migration}`} aria-labelledby="hosting-migration">
        <div>
          <h2 id="hosting-migration">Moving an existing website?</h2>
          <p>Send us your current URL and the platform you use. We’ll check what needs to move, agree the switch with you, and test your pages and forms before pointing your domain to the new host.</p>
        </div>
        <Link href={hostingInquiryHref()} className={studio.primaryButton}>Ask about migration <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </section>

      <section className={`${styles.container} ${styles.faq}`} aria-labelledby="hosting-questions">
        <h2 id="hosting-questions">Questions about hosting</h2>
        <div>
          {questions.map(({ question, answer }) => (
            <details key={question} name="hosting-questions">
              <summary>{question}<Plus size={18} aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
