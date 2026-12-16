import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, MessageCircle, Plus } from "lucide-react";
import { CONTACT_EMAIL, WHATSAPP_HREF } from "@/lib/utils";
import { MARKETPLACE_LISTINGS, MARKETPLACES } from "@/lib/services";
import { faqPageData } from "@/lib/site-metadata";
import { StructuredData } from "@/components/structured-data";
import { StudioCareVisual, StudioSearchChart } from "./studio-care-visuals";
import { studioBriefHref, studioCallHref, studioHref, studioInquiryLinks, studioProjectHref, studioServiceHref, type StudioInquiryService } from "./studio-links";
import studio from "./studio.module.css";
import styles from "./studio-sections.module.css";

const clients = [
  { name: "Beosam", slug: "beosam" },
  { name: "PICL", slug: "picl" },
  { name: "NoMoreChemFear", slug: "nomorechemfear" },
  { name: "Urban Saints", slug: "urban-saints" },
  { name: "JKuber", slug: "jkuber" },
];

const services = [
  { slug: "websites", title: "Websites & Shopify", label: "Design and development", preview: "/work/snapshots/picl-desktop.webp", description: "Marketing sites and online stores with clear paths to enquiring or buying.", deliverables: ["Web design", "Next.js", "Shopify"] },
  { slug: MARKETPLACE_LISTINGS.slug, title: "Marketplace listings", label: "Product catalogues", preview: "/work/snapshots/beosam-desktop.webp", description: "Prepare and upload product listings, SKU variants, images and catalogue data for each sales channel.", deliverables: MARKETPLACES },
  { slug: "software", title: "Custom software", label: "Internal tools and SaaS", preview: "/work/hrms-dashboard-sanitized.webp", description: "Dashboards, customer portals and internal tools built around how your team works.", deliverables: ["Web apps", "Dashboards", "Integrations"] },
  { slug: "apps", title: "Mobile apps", label: "iOS and Android", preview: "/images/services/app-development.webp", description: "Design and development for iOS and Android, from the first prototype to store submission.", deliverables: ["iOS", "Android", "React Native"] },
  { slug: "ai", title: "AI & workflow automation", label: "Integrations and reviews", preview: "/work/content-studio-product-system.webp", description: "Connect your tools and automate repetitive work, with review steps where your team needs them.", deliverables: ["Lead routing", "Document workflows", "Approvals"] },
  { slug: "seo", title: "Search engine optimization", label: "Technical and content SEO", preview: "/images/services/seo.webp", description: "Fix technical issues and build content around the questions your customers already search for.", deliverables: ["Technical audits", "Search strategy", "Reporting"] },
  { slug: "digital-marketing", title: "Digital marketing", label: "Campaigns and measurement", preview: "/work/bakkit-marketing-creative.webp", description: "Launch campaigns with the creative, landing pages and tracking to see which ones bring qualified leads.", deliverables: ["Meta & Google", "Campaign creative", "Conversion tracking"] },
] as const;

const platformPills = new Map([["Meta", "meta"], ["Google", "google"], ["iOS", "ios"], ["Android", "android"]]);

const faqs = [
  { question: "Is the first call free?", answer: "Yes. Request a time on WhatsApp. We’ll talk through your goals and what we would need to scope the work." },
  { question: "How much does a project cost?", answer: "We put together a quote after a short conversation about what you need. The price depends on the scope, the content you have ready, and any tools the project needs to connect to." },
  { question: "Can you improve our existing website?", answer: "Yes. We can review what you have and work on the pages, user flows or technical issues that matter most. If the site needs a full rebuild, we’ll scope that with you." },
  { question: "How long does a project take?", answer: "A focused landing page typically takes two to three weeks, and a Shopify store usually takes four to six. Software and app timelines depend on the first release’s features and integrations." },
  { question: "Do you work with international clients?", answer: "Yes. We work remotely with teams worldwide. At the start of each project, we agree on meeting times that work across time zones, review milestones and how to share feedback." },
  { question: "Can you help after launch?", answer: "Yes. We can stay involved for updates, analytics, search or ongoing improvements. We’ll agree what support you need and how the handover works before the project starts." },
];

export function StudioClients() {
  return (
    <section aria-label="Selected Arup clients" className={`${styles.section} ${styles.clients}`}>
      <p>Selected clients</p>
      <ul>
        {clients.map(({ name, slug }) => (
          <li key={slug}><Link href={studioProjectHref(slug)}>{name}</Link></li>
        ))}
      </ul>
    </section>
  );
}

export function StudioServices({ directory = false }: { directory?: boolean }) {
  return (
    <section id="services" aria-labelledby={directory ? undefined : "services-title"} aria-label={directory ? "Service directory" : undefined} className={`${styles.section} ${styles.services}`}>
      {!directory && <div className={styles.sectionHead}>
        <div>
          <p className={studio.kicker}><span /> Services</p>
          <h2 id="services-title" className={styles.heading}>What we can build together.</h2>
        </div>
        <div className={styles.sectionAside}>
          <p>Build a product, get your catalogue ready for marketplaces, or automate work your team does by hand.</p>
          <Link href={studioHref("services")} className={studio.textLink}>Explore all services <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
      </div>}
      <ul className={styles.serviceList}>
        {services.map(({ slug, title, label, preview, description, deliverables }) => {
          const tags = directory ? deliverables : deliverables.flatMap((tag) => tag === "Meta & Google" ? ["Meta", "Google"] : [tag]);
          return (
            <li key={slug} id={directory ? slug : undefined} data-home-service={directory ? undefined : slug}>
              <Link href={studioServiceHref(slug)} className={styles.serviceLink}>
                <div className={styles.serviceName}>
                  <h3>{title}</h3><p>{label}</p>
                </div>
                {directory && (
                  <span className={styles.servicePreview} aria-hidden="true">
                    <Image src={preview} alt="" fill sizes="220px" />
                  </span>
                )}
                <div>
                  <p>{description}</p>
                  <ul className={styles.deliverables} aria-label="Deliverables">
                    {tags.map((tag) => <li key={tag} data-platform={directory ? undefined : platformPills.get(tag)}>{tag}</li>)}
                  </ul>
                </div>
                <span className={styles.roundArrow}><ArrowUpRight size={19} aria-hidden="true" /></span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

const showStudioFounder = false;

export function StudioAbout({ standalone = false }: { standalone?: boolean }) {
  if (!showStudioFounder) return null;

  return (
    <section id="about" aria-labelledby="about-title" className={`${styles.section} ${styles.about}`}>
      <div className={styles.aboutCopy}>
        <p className={studio.kicker}><span /> About Arup</p>
        <h2 id="about-title" className={styles.heading}>Hi, I’m <span>Arpit Saini.</span></h2>
        <p className={styles.founderRole}>Founder, Arup Technologies</p>
        <p>I work directly with businesses worldwide from the first conversation through design, development and launch.</p>
        <div className={styles.aboutActions}>
          <a href={studioCallHref} data-discovery-call target="_blank" rel="noopener noreferrer" className={studio.primaryButton}>Book a free call <ArrowUpRight size={18} aria-hidden="true" /></a>
          {!standalone && <Link href={studioHref("about")} className={studio.textLink}>More about Arup <ArrowUpRight size={17} aria-hidden="true" /></Link>}
        </div>
      </div>
      <div className={styles.founderVisual} aria-hidden="true">
        <div className={styles.founderPlate}>
          <Image src="/brand/logo-transparent.webp" alt="" width={93} height={30} />
          <div className={styles.founderImage}>
            <Image src="/generated/device-system.webp" alt="" fill sizes="280px" />
          </div>
          <p>Arpit Saini <span>Founder</span></p>
        </div>
      </div>
    </section>
  );
}

export function StudioAfterLaunch() {
  return (
    <section className={`${styles.section} ${styles.afterLaunch}`} aria-labelledby="after-launch-title">
      <div className={styles.afterLaunchHead}>
        <p className={studio.kicker}><span /> After launch</p>
        <h2 id="after-launch-title" className={styles.heading}>Keep the site running. Keep improving it.</h2>
      </div>
      <div className={styles.careGrid}>
        <article className={styles.careCard}>
          <StudioCareVisual />
          <div className={styles.careCopy}>
            <h3>Launch &amp; care</h3>
            <p>Get a tested release, clear handover and a plan for updates once your site is live.</p>
            <Link href={studioHref("how-we-work")} className={studio.textLink}>See how we work <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </article>
        <article className={styles.careCard}>
          <StudioSearchChart />
          <div className={styles.careCopy}>
            <h3>Marketing &amp; search</h3>
            <p>Connect campaigns and search to the pages and enquiries you can measure.</p>
            <Link href={studioServiceHref("digital-marketing")} className={studio.textLink}>Explore digital marketing <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </article>
      </div>
    </section>
  );
}

export function StudioFaq() {
  return (
    <section aria-labelledby="faq-title" className={`${styles.section} ${styles.faq}`}>
      <StructuredData data={faqPageData(faqs)} />
      <div className={styles.faqIntro}>
        <p className={studio.kicker}><span /> Before we start</p>
        <h2 id="faq-title" className={styles.heading}>Common questions.</h2>
        <a href={WHATSAPP_HREF} className={studio.textLink} target="_blank" rel="noopener noreferrer">Ask us on WhatsApp <ArrowUpRight size={16} aria-hidden="true" /></a>
      </div>
      <div className={styles.faqItems}>
        {faqs.map(({ question, answer }, index) => (
          <details key={question} className={styles.faqItem} name="studio-faq" open={index === 0}>
            <summary>
              <span>{question}</span>
              <span className={styles.faqIcon}><Plus size={19} aria-hidden="true" /></span>
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function StudioContact({ service, offer }: { service?: StudioInquiryService; offer?: { heading: string; body: string; briefLabel?: string } }) {
  const { call, brief } = studioInquiryLinks(service);

  return (
    <section id="contact" aria-labelledby="contact-title" className={`${styles.section} ${styles.contact}`}>
      <div className={styles.contactPanel}>
        <p className={studio.kicker}><span /> Get in touch</p>
        <h2 id="contact-title" className={styles.contactTitle} data-offer={Boolean(offer)}>{offer?.heading ?? <>What are you<br />building next<span>?</span></>}</h2>
        <p className={styles.contactDescription}>{offer?.body ?? "Tell us what you’re working on. Request a free discovery call on WhatsApp and we’ll confirm a time with you."}</p>
        <div className={studio.actions}>
          <a href={call} data-discovery-call data-service-slug={service?.slug} className={studio.primaryButton} target="_blank" rel="noopener noreferrer">
            Book a free call <MessageCircle size={18} aria-hidden="true" />
          </a>
          <Link href={brief} className={styles.outlineLink}>{offer?.briefLabel ?? "Send a project brief"} <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
        <a href={`mailto:${CONTACT_EMAIL}`} className={styles.contactEmail}>{CONTACT_EMAIL}</a>
      </div>
    </section>
  );
}

export function StudioFooter() {
  return (
    <footer id="studio-footer" className={styles.footer}>
      <div className={`${styles.section} ${styles.footerMain}`}>
        <div className={styles.footerBrand}>
          <Link href={studioHref()} aria-label="Arup Technologies studio home">
            <Image src="/brand/logo-transparent.webp" alt="" width={112} height={35} />
          </Link>
          <p>Independent digital studio<br />Working remotely worldwide</p>
        </div>
        <nav aria-label="Footer navigation" className={styles.footerLinks}>
          <p>Studio</p>
          <ul>
            <li><Link href={studioHref("work")}>Work</Link></li>
            <li><Link href={studioHref("services")}>Services</Link></li>
            <li><Link href={studioHref("how-we-work")}>Process</Link></li>
            <li><Link href={studioHref("about")}>About</Link></li>
          </ul>
        </nav>
        <div className={styles.footerLinks}>
          <p>Contact</p>
          <ul>
            <li><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
            <li><Link href={studioBriefHref}>Project enquiry <ArrowUpRight size={13} aria-hidden="true" /></Link></li>
          </ul>
          <a className={styles.footerCall} href={studioCallHref} data-discovery-call target="_blank" rel="noopener noreferrer">Book a free call <ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
      </div>
      <div className={`${styles.section} ${styles.footerBottom}`}>
        <span>© {new Date().getFullYear()} Arup Technologies</span>
        <a href="#top">Back to top <ArrowUp size={14} aria-hidden="true" /></a>
      </div>
      <div className={styles.footerWordmark} aria-hidden="true">ARUP</div>
    </footer>
  );
}
