export type ServiceFaq = { question: string; answer: string };

export type ServiceDetail = {
  slug: string;
  searchTitle: string;
  searchDescription: string;
  h1: string;
  intro: string;
  audience: string;
  problems: string[];
  outcomes: string[];
  scope?: { heading: string; items: { title: string; description: string }[] };
  process: { label: string; detail: string }[];
  proof: { label: string; detail: string; href?: string; kind: "client" | "study" }[];
  engagement: { timing: string; clientProvides: string[]; handover: string };
  relatedSlugs: string[];
  cta: { heading: string; body: string; briefLabel?: string };
  pattern: "workbench" | "campaign" | "audit" | "release" | "mobile" | "workflow" | "catalogue";
  patternTitle: string;
  patternBody: string;
  patternItems: string[];
  contactPrompt: string;
  faqs: ServiceFaq[];
};

export const SERVICE_DETAILS: Record<string, ServiceDetail> = {
  "marketplace-listings": {
    slug: "marketplace-listings",
    searchTitle: "Amazon & Marketplace Product Listing Services in India | Arup",
    searchDescription: "Get product listing and catalogue help for Amazon, Flipkart, Myntra and AJIO. Arup prepares listing copy, images, SKU variants and bulk upload files.",
    h1: "Marketplace product listing services",
    intro: "Arup helps brands in India and overseas prepare, submit and update listings on Amazon India, Flipkart, Myntra and AJIO. Start with a new catalogue, a batch of products or existing listings that need corrections.",
    audience: "For D2C brands and retailers selling through Amazon, Flipkart, Myntra or AJIO.",
    problems: [
      "Product names, sizes, colours and SKUs are inconsistent across your files.",
      "Each marketplace asks for a different category, template or set of attributes.",
      "Some submissions are pending or rejected and your team needs a clear way to track fixes.",
    ],
    outcomes: [
      "Product data mapped to the required fields for each agreed channel",
      "Listing copy, images and variants prepared for submission",
      "A tracker of submitted, published and pending items, with links where available",
    ],
    scope: { heading: "What we handle on each marketplace", items: [
      { title: "Amazon product listings", description: "Prepare titles, bullet points, image galleries and size or colour variations. Review existing listings for missing attributes and rejected updates." },
      { title: "Flipkart catalogue uploads", description: "Map your products to Flipkart categories and attributes, prepare supported upload sheets and track any corrections that come back from review." },
      { title: "Myntra and AJIO listings", description: "Prepare fashion catalogues with consistent style codes, size charts, colours and approved imagery. Keep the submission and correction status visible to your team." },
    ] },
    process: [
      { label: "Audit the catalogue", detail: "We review your products, target marketplaces, existing listings, seller access and missing information." },
      { label: "Prepare the batch", detail: "We map categories and attributes, organise SKUs and images, and review a representative batch with you." },
      { label: "Submit and check", detail: "We use the approved upload process, check the published results and document corrections or approval requests." },
    ],
    proof: [
      { label: "Beosam", detail: "Arup worked on marketplace listings for Beosam alongside product catalogue and Shopify work.", href: "/work/beosam/#marketplace-listings", kind: "client" },
    ],
    engagement: {
      timing: "Quoted by marketplace, category and SKU volume. Platform review time varies.",
      clientProvides: ["Product data and approved images", "Target marketplaces and existing catalogue files", "Access to the relevant seller accounts through your approved process"],
      handover: "You receive the prepared catalogue and upload files, records of submitted items and links to confirmed listings where available.",
    },
    relatedSlugs: ["websites", "digital-marketing", "seo"],
    cta: { heading: "Get a quote for your catalogue.", body: "Share your target marketplaces, approximate SKU count and whether you need a first upload or updates. We’ll use that to scope the work." },
    pattern: "catalogue",
    patternTitle: "One product catalogue, mapped to each channel.",
    patternBody: "A consistent SKU and variant structure makes marketplace submissions easier to check, update and hand over.",
    patternItems: ["Master product data and images", "Channel-specific fields and templates", "Submission status and live links"],
    contactPrompt: "Share your marketplace, category and approximate SKU count.",
    faqs: [
      { question: "Which marketplaces can you help with?", answer: "We help prepare and submit listings for Amazon, Flipkart, Myntra and AJIO. We confirm the marketplace, category and seller access before setting the scope." },
      { question: "Can you update listings we already have?", answer: "Yes. We can review titles, descriptions, images, attributes and variants, then agree which listings to fix or improve." },
      { question: "What do you need before you start?", answer: "We need your product data, approved images, marketplace targets and the seller access needed for the agreed work." },
      { question: "How long does approval take?", answer: "We estimate our preparation and submission work after reviewing the catalogue. Each marketplace controls its own approval and publication timelines." },
    ],
  },
  websites: {
    slug: "websites",
    searchTitle: "Shopify & Website Development Services | Arup Technologies",
    searchDescription:
      "Custom Shopify theme development, store redesign and business websites. Work remotely with Arup on mobile shopping, analytics and launch support.",
    h1: "Shopify & website development",
    intro:
      "Arup builds custom Shopify stores and business websites for brands in India and internationally. We handle design, development, launch checks and the handover so your team can manage the site after release.",
    audience:
      "For founders, D2C brands, and growing teams that have outgrown a template, a slow site, or a disconnected Shopify setup.",
    problems: ["Your message is clear in your head but not on the page.", "The site looks acceptable but makes every next step harder.", "Analytics, SEO, and commerce operations are disconnected."],
    outcomes: [
      "A clear page structure built around the buyer’s next decision",
      "Fast, responsive implementation in Next.js or Shopify",
      "Analytics, CTA events, metadata, sitemap, and structured data connected",
      "A clean handover so your team can update the site without a relay race",
    ],
    scope: { heading: "New stores, redesigns and business websites", items: [
      { title: "Shopify store development", description: "Plan the catalogue, design the theme and build product and collection pages, navigation, search and a mobile shopping flow." },
      { title: "Shopify store redesign services", description: "Improve product and collection pages, search, filters and the mobile shopping flow. Review the work in a draft theme while your current store stays live." },
      { title: "Lead-generation websites", description: "Build responsive service pages and landing pages with a clear enquiry path, editable content, technical SEO foundations and conversion tracking." },
    ] },
    process: [{ label: "Shape the buyer journey", detail: "We clarify the offer, audience, pages, and conversion path before visual work begins." }, { label: "Build the system", detail: "We design the page language, implement it in Next.js or Shopify, and keep performance in the room." }, { label: "Verify the handover", detail: "Analytics, SEO foundations, responsive behavior, and editing workflows are checked before launch." }],
    proof: [{ label: "Beosam", detail: "Arup designed and built Beosam’s live Shopify theme, with five shopping collections, combinable filters, quick add and a bag that needs no cart app, and kept the existing checkout working through launch.", href: "/work/beosam/", kind: "client" }, { label: "NoMoreChemFear", detail: "A chemistry tutoring website with a clear path to enquire about classes.", href: "/work/nomorechemfear/", kind: "client" }],
    engagement: { timing: "Landing pages 2–3 weeks · Shopify stores 4–6 weeks", clientProvides: ["Your current store or website URL, if you have one", "The pages or shopping steps to improve and the apps you rely on", "One decision-maker for weekly reviews"], handover: "You receive the deployed site, analytics events, metadata, and a clear editing or maintenance handover." },
    relatedSlugs: ["marketplace-listings", "seo", "digital-marketing", "software"],
    cta: {
      heading: "Get a quote for your Shopify store or website.",
      body: "For a redesign, send your store URL, the pages you want to improve and the apps you rely on. For a new build, tell us what you’re launching and when.",
      briefLabel: "Request a project quote",
    },
    pattern: "workbench", patternTitle: "The page is part of the product.", patternBody: "The strongest builds connect message, interface, measurement, and the handoff behind them.", patternItems: ["Buyer journey before page count", "Design language before decoration", "Launch checks before the handover"], contactPrompt: "Tell us what the current website is making harder.",
    faqs: [
      { question: "Do you build Shopify stores?", answer: "Yes. We design and build Shopify stores, improve existing stores, and support ongoing commerce operations." },
      { question: "Can customers keep shopping during a Shopify redesign?", answer: "Yes. We build and test the redesign in an unpublished theme, then agree when to publish it. Before launch, we check your mobile shopping flow, app integrations and checkout. We keep existing product and collection URLs where possible and test redirects for URLs that change." },
      { question: "How long does a website take?", answer: "A focused landing page usually takes two to three weeks. A larger Shopify store typically takes four to six weeks, depending on content and integrations." },
      { question: "Will SEO be included?", answer: "The build includes technical SEO foundations such as page metadata, canonical URLs, sitemap coverage, structured data, and analytics. Ongoing SEO is available as a separate service." },
      { question: "Can you improve a site without rebuilding everything?", answer: "Yes. We can audit the current structure and fix the highest-impact issues before recommending a rebuild." },
      { question: "What affects the cost of a Shopify redesign?", answer: "The quote depends on how many page templates need work, whether the theme needs custom sections, and which apps or integrations we need to adapt. Share your store URL and the shopping steps that need work so we can scope the first release." },
    ],
  },
  "digital-marketing": {
    slug: "digital-marketing",
    searchTitle: "Digital Marketing & Paid Ads Services | Arup Technologies",
    searchDescription:
      "Google Ads, Meta Ads, campaign landing pages and lead tracking. Arup works remotely with digital marketing clients in India and internationally.",
    h1: "Digital marketing & paid ads",
    intro:
      "Work directly with Arup on Google Ads, Meta Ads, creative, landing pages and tracking. We run campaigns for businesses in India and internationally, with targeting and reporting shaped around the markets you sell in.",
    audience:
      "For D2C brands, local businesses, and growing teams that need a focused acquisition system instead of disconnected ad accounts and reports.",
    problems: ["Campaigns generate clicks but not enough qualified conversations.", "Creative is being reused without learning what the audience responds to.", "Landing pages and tracking make performance hard to trust."],
    outcomes: [
      "A campaign plan tied to the audience, offer, and buying moment",
      "Creative variations made for the channel rather than stock-swapped templates",
      "Landing pages and forms aligned to each campaign",
      "Reporting on leads, CAC, ROAS, and pipeline instead of impressions alone",
    ],
    scope: { heading: "Campaigns built around the enquiry", items: [
      { title: "Google Ads for people already searching", description: "Start with the services, locations and buying searches that fit your offer. Send visitors to a relevant page and measure the enquiries it generates." },
      { title: "Meta Ads and campaign creative", description: "Test clear offers and several creative angles. Use the same message across the ad, landing page and follow-up." },
      { title: "Landing pages and lead tracking", description: "Set up form and WhatsApp tracking so your team can see which campaigns start conversations and which lead to genuine enquiries." },
    ] },
    process: [{ label: "Find the buying moment", detail: "We define the audience, offer, angle, and action the campaign needs to earn." }, { label: "Make the testable system", detail: "Creative, landing pages, tracking, and campaign structure are built as one loop." }, { label: "Iterate on evidence", detail: "We keep what creates qualified demand and cut what only creates activity." }],
    proof: [{ label: "Campaign creative for BAKKIT", detail: "Channel-specific creative and campaign assets for Cave Man Foods’ BAKKIT brand.", href: "/work/campaign-creative/", kind: "client" }, { label: "Editing Studio", detail: "Arup’s video studio for ads and reels: motion built in code so text and products stay exact, one edit in every social format, and checks before every delivery.", href: "/work/editing-studio/", kind: "client" }],
    engagement: { timing: "Kickoff in 1 week · monthly retainer thereafter", clientProvides: ["Offer, margins, and target customer", "Existing account access and past performance", "A clear lead qualification definition"], handover: "You receive campaign assets, a live measurement setup, and reporting that ties activity to business outcomes." },
    relatedSlugs: ["websites", "seo", "ai"],
    cta: { heading: "Plan your next campaign.", body: "Tell us what you sell, where your customers are, and what counts as a good enquiry. We’ll discuss the channel and first campaign to test." },
    pattern: "campaign", patternTitle: "Every campaign is a learning loop.", patternBody: "Creative, landing page, audience, and measurement should answer the same business question.", patternItems: ["One offer, clearly framed", "Several creative angles worth testing", "A conversion event you can trust"], contactPrompt: "Tell us which campaign is underperforming and what a qualified lead means.",
    faqs: [
      { question: "Which advertising platforms do you manage?", answer: "We work across Meta and Google, and use LinkedIn when the audience and economics make sense." },
      { question: "Do you create the ad creative?", answer: "Yes. We can produce the static and short-form creative needed to test a campaign and keep its visual voice consistent." },
      { question: "How do you report performance?", answer: "We connect campaign, landing page, and conversion data so the conversation is about qualified leads, CAC, ROAS, and pipeline." },
      { question: "How much budget should we start with?", answer: "We recommend a test budget based on the offer, audience, margin, and conversion goal. The first month should buy learning as well as reach." },
      { question: "Can you work with campaigns already running?", answer: "Yes. We can audit the account, landing page, creative, and tracking before deciding whether to optimize or rebuild the campaign structure." },
    ],
  },
  seo: {
    slug: "seo",
    searchTitle: "Technical & On-Page SEO Services | Arup Technologies",
    searchDescription:
      "Technical SEO audits, buyer-focused content, internal links and tracking for businesses targeting local or international markets.",
    h1: "Technical & on-page SEO services",
    intro:
      "Arup helps service businesses improve the pages buyers land on from Google. We review crawl and indexing issues, search intent, content and internal links, then measure how relevant searches turn into enquiries.",
    audience:
      "For service businesses, e-commerce brands and founders who want to be found for the products and services they sell.",
    problems: ["The site is indexed, but not for the searches that lead to work.", "Technical issues and duplicate paths are quietly weakening important pages.", "Reports show movement without explaining what deserves the next hour."],
    outcomes: [
      "A technical audit covering crawlability, indexation, performance, and duplicate paths",
      "Keyword and topic decisions based on search intent and commercial relevance",
      "On-page improvements, internal links, headings, titles, and descriptions",
      "Monthly reporting on rankings, organic traffic, and contact-form conversions",
    ],
    scope: { heading: "Technical, on-page and local SEO", items: [
      { title: "Technical SEO audit", description: "Check what Google can crawl and index, then prioritise broken links, canonical conflicts, redirects or slow templates that affect useful pages." },
      { title: "Service-page and content SEO", description: "Map each buyer search to the right page. Improve the title, headings, copy, examples and links so someone can decide whether to enquire." },
      { title: "Local and regional SEO", description: "Review the locations you serve, your published business information and the regional searches that lead to calls and written enquiries." },
    ] },
    process: [{ label: "Diagnose the search path", detail: "We inspect crawlability, indexation, intent, competitors, and conversion paths." }, { label: "Fix the important pages", detail: "Technical fixes, headings, metadata, internal links, and content decisions follow commercial relevance." }, { label: "Measure useful movement", detail: "Search Console, analytics, and lead signals show what changed and what to do next." }],
    proof: [{ label: "Search Console workflow", detail: "A reporting capability study showing queries, movers, and next actions.", kind: "study" }, { label: "Local search strategy", detail: "We map location-specific searches to relevant service pages and contact paths.", kind: "study" }],
    engagement: { timing: "Audit 2 weeks · retainer usually 6-month minimum", clientProvides: ["Business priorities and best customers", "Search Console and analytics access", "Approval for technical and content changes"], handover: "You receive a prioritized audit, implementation notes, content decisions, and monthly reporting tied to inquiries." },
    relatedSlugs: ["websites", "digital-marketing", "ai"],
    cta: { heading: "Make the right searches easier to find.", body: "We will separate technical noise from the pages and queries that deserve attention first." },
    pattern: "audit", patternTitle: "Find the page that deserves the next hour.", patternBody: "SEO work gets useful when technical signals, search intent, and business relevance point in the same direction.", patternItems: ["Crawl and index signals", "Intent behind the query", "A conversion path after the click"], contactPrompt: "Tell us which searches matter and where the current site falls short.",
    faqs: [
      { question: "How long does SEO take to show results?", answer: "Technical improvements can be visible after recrawling, while competitive searches usually need consistent work over several months. We report the leading indicators as well as leads." },
      { question: "Do you guarantee page-one rankings?", answer: "No. Search results depend on competition and many changing signals. We commit to clear work, measurement, and honest recommendations." },
      { question: "Can you improve an existing website?", answer: "Yes. We can audit and improve an existing site before recommending a rebuild, so the investment matches the actual problem." },
      { question: "Do you offer local SEO?", answer: "Yes. We can work on local intent, service-area pages, business information, internal links, and the conversion path that follows a local search." },
      { question: "Will you write every article?", answer: "Not automatically. We decide which content deserves to exist first, then write it or give your team a clear brief based on the workflow that fits." },
    ],
  },
  software: {
    slug: "software",
    searchTitle: "Custom Software & Internal Tool Development | Arup",
    searchDescription:
      "Custom web apps, internal tools, dashboards and SaaS MVPs for remote teams. Arup scopes, builds and hands over software with working demos.",
    h1: "Custom software development",
    intro:
      "Arup develops custom web apps, internal tools and dashboards for teams in India and internationally. Bring an operations workflow, a spreadsheet your team has outgrown or a SaaS MVP ready for its next release.",
    audience:
      "For startups and growing teams replacing fragile spreadsheets, disconnected tools, or an MVP that has reached its limits.",
    problems: ["Important work lives in spreadsheets, chats, and memory.", "The MVP has users but the foundation is slowing every change.", "Scope keeps expanding because the next release is not clearly shaped."],
    outcomes: [
      "A practical product shape and scope before development begins",
      "A modern TypeScript, Next.js, Node, and Postgres implementation where it fits",
      "Weekly working demos and clear decisions when scope changes",
      "Deployment, documentation, handover, and a 30-day support window",
    ],
    scope: { heading: "Internal tools, dashboards and SaaS MVPs", items: [
      { title: "Internal operations tools", description: "Move repetitive work out of spreadsheets into a tool with clear ownership, access roles and approval steps." },
      { title: "Custom dashboards and portals", description: "Give staff or customers a view of the information they need, with access and integrations scoped to their role." },
      { title: "SaaS MVP development", description: "Define the first end-to-end workflow, build it for real users, and use their feedback to choose what ships next." },
    ] },
    process: [{ label: "Shape the smallest product", detail: "We define users, decisions, data, and the first vertical slice before code expands." }, { label: "Show working software", detail: "Weekly demos make trade-offs visible while they are still cheap to change." }, { label: "Release with a handover", detail: "Deployment, documentation, and support keep the product usable after launch." }],
    proof: [{ label: "Human Resource Management System", detail: "An HR operations product designed, built and sold by Arup. The case uses sanitized data.", href: "/work/hrms/", kind: "study" }, { label: "Employee Management System", detail: "A workforce operations product built and sold by Arup, shown with sanitized demonstration data.", href: "/work/employee-management-system/", kind: "study" }],
    engagement: { timing: "MVPs 6–10 weeks · internal tools 3–6 weeks", clientProvides: ["The current workflow and its bottleneck", "Access to users or subject-matter experts", "A decision-maker for weekly demos"], handover: "You receive deployed software, documentation, source access, and a 30-day support window." },
    relatedSlugs: ["apps", "ai", "websites"],
    cta: { heading: "Build the part of the business that keeps breaking.", body: "Bring the spreadsheet, workflow, or MVP that has reached its limit. We will shape a smaller first release." },
    pattern: "release", patternTitle: "Ship the smallest useful slice.", patternBody: "A focused release gives the team something real to test before the scope becomes expensive.", patternItems: ["A workflow people already understand", "One vertical slice that works end to end", "A release decision every week"], contactPrompt: "Show us the spreadsheet, workflow, or MVP that has reached its limit.",
    faqs: [
      { question: "What kind of software do you build?", answer: "We build custom web apps, internal operations tools, MVPs, dashboards, and workflow products that solve a specific business problem." },
      { question: "Can you work with an existing codebase?", answer: "Yes. We can audit an existing product, improve it, or plan a focused rebuild when the current foundation is slowing the team down." },
      { question: "How do you keep software projects on track?", answer: "We shape the scope before code, show working progress weekly, and make trade-offs visible while they are still inexpensive to change." },
      { question: "Can you connect to the tools we already use?", answer: "Usually. We inspect the existing workflow and choose integrations or replacement based on the actual bottleneck, not on a preferred stack." },
      { question: "What happens after the support window?", answer: "You can take the product forward with the documentation and source access, or continue with a focused maintenance and improvement arrangement." },
    ],
  },
  apps: {
    slug: "apps",
    searchTitle: "React Native Mobile App Development | Arup Technologies",
    searchDescription:
      "React Native and Expo development for iOS and Android. Arup helps remote teams scope, build, test and release mobile apps.",
    h1: "Mobile app development for iOS & Android",
    intro:
      "Arup designs and builds React Native apps for teams in India and internationally. We shape the first release, build a shared iOS and Android codebase, and help with testing, analytics and app store submissions.",
    audience:
      "For founders and product teams with a focused mobile use case, an MVP to validate, or a product that needs a faster release rhythm.",
    problems: ["The mobile use case is valuable but still too broad to ship.", "iOS and Android work is splitting into two expensive code paths.", "Release, analytics, and post-launch fixes were left until the end."],
    outcomes: [
      "A focused product flow and scope before implementation",
      "React Native or Expo delivery from one codebase for both stores",
      "Native-feel navigation, notifications, deep links, and analytics",
      "Store submission support and an update path for post-launch fixes",
    ],
    scope: { heading: "From a mobile MVP to an app release", items: [
      { title: "React Native development", description: "Build a shared codebase for iOS and Android and decide which platform-specific capabilities the app actually needs." },
      { title: "App design and testing", description: "Prototype the core flow, then review it on real devices with attention to accessibility, connectivity and failure states." },
      { title: "App Store and Google Play submission", description: "Prepare release builds, analytics and submission materials. Your team owns store access and approves each release." },
    ] },
    process: [{ label: "Narrow the first release", detail: "We focus the mobile journey on the smallest useful action and its real-world constraints." }, { label: "Build the shared foundation", detail: "React Native or Expo keeps the product maintainable while platform details still feel native." }, { label: "Publish and learn", detail: "Analytics, store submission, and an update path are part of the release plan." }],
    proof: [{ label: "Mobile capability study", detail: "A labeled concept showing app flows, states, and release thinking.", kind: "study" }],
    engagement: { timing: "MVPs 8–12 weeks · v1 launches 12–16 weeks", clientProvides: ["The core mobile use case", "User access for testing", "Store accounts and release approvals"], handover: "You receive the app builds, analytics setup, store submission support, and an update path." },
    relatedSlugs: ["software", "websites", "ai"],
    cta: { heading: "Give the useful part of the product a place in someone’s day.", body: "Start with the mobile action that matters. We will keep the first release focused." },
    pattern: "mobile", patternTitle: "One mobile action worth returning to.", patternBody: "The first release should make one useful moment feel effortless before it tries to become an entire platform.", patternItems: ["A focused first-use flow", "Native-feeling states and feedback", "Analytics from the first release"], contactPrompt: "Tell us which mobile action needs to become easier for your users.",
    faqs: [
      { question: "Do you build for both iOS and Android?", answer: "Yes. React Native or Expo lets us share the product foundation while keeping the interaction details appropriate to each platform." },
      { question: "Can you start with an MVP?", answer: "Yes. We help narrow the first release to the smallest useful product that can be tested with real users." },
      { question: "Do you handle app-store publishing?", answer: "Yes. Store setup, release preparation, analytics, and submission support can be part of the engagement." },
      { question: "Can you work from an existing app or codebase?", answer: "Yes. We can audit the current product, improve a core flow, or plan a focused rebuild when the foundation is slowing releases." },
      { question: "How do you decide what belongs in the first release?", answer: "We start with the one mobile action that proves the product is useful, then add supporting states and measurement around it." },
    ],
  },
  ai: {
    slug: "ai",
    searchTitle: "AI Workflow Automation Services | Arup Technologies",
    searchDescription:
      "Get AI workflow automation for lead routing, reporting, and approvals. Arup connects your tools and builds pilots with human review and monitoring.",
    h1: "AI workflow automation services",
    intro:
      "Arup maps one repetitive business workflow, connects the tools you use, and builds an automation you can pilot. We add human review where decisions or sensitive outputs need it.",
    audience:
      "For teams with repetitive operations, content review, support, reporting, or knowledge work that is slow, expensive, or spread across too many tools.",
    problems: ["People repeat the same decisions across too many tools.", "Useful knowledge is trapped in documents, chats, and inboxes.", "Automation is tempting, but nobody trusts an unchecked output."],
    outcomes: [
      "A map of the trigger, data, handoffs and exceptions for one workflow",
      "A pilot connected to the agreed tools, using n8n, Zapier or custom code where it fits",
      "A review queue or alert when the workflow cannot finish on its own",
      "A handover with test cases, review rules and instructions for retrying failed steps",
    ],
    scope: { heading: "Pilot one workflow", items: [
      { title: "Route new enquiries to the right person", description: "When a project form comes in, create a CRM record and assign an owner. Flag missing details for the owner to check and queue any drafted reply for review." },
      { title: "Prepare a weekly report", description: "Pull orders, ad spend or other approved data into one draft on a schedule. Flag gaps and send it to the report owner to check before sharing." },
      { title: "Review content or documents", description: "Put a draft or extracted fields into a review queue. Show the source beside the output, then record who approved it or sent it back." },
    ] },
    process: [
      { label: "Map the trigger and handoff", detail: "Agree what starts the workflow, which tools it touches, and who handles an exception." },
      { label: "Test the workflow with sample inputs", detail: "Run normal cases alongside missing data and tool failures. Check what reaches the destination and what goes to review." },
      { label: "Review the pilot and hand it over", detail: "Look at time spent, exceptions and manual corrections. Agree what to adjust before expanding the rollout." },
    ],
    proof: [{ label: "Content Studio", detail: "Arup built and runs an AI content system for Brahhm’s organic food brands. It writes only from verified product facts, checks every claim against food-advertising rules, and stops for the founder’s approval before images or reels are made.", href: "/work/content-studio/", kind: "client" }, { label: "Workflow automation guide", detail: "A decision guide for choosing between a process change, SaaS, automation and a custom system.", href: "/ai-workflow-automation/", kind: "study" }],
    engagement: { timing: "Prototypes 2–4 weeks · production 6–10 weeks", clientProvides: ["One repetitive workflow and an example of what starts it", "The tools it moves through and a sample of the intended result", "A reviewer who can decide what needs approval"], handover: "You receive the working workflow, access and review rules, sample test cases, and instructions for spotting and retrying failures." },
    relatedSlugs: ["software", "digital-marketing", "apps"],
    cta: {
      heading: "Tell us which workflow you want to automate.",
      body: "Share what starts the work, the tools you use, and what a good result looks like. We’ll help you scope a first pilot.",
      briefLabel: "Send an automation brief",
    },
    pattern: "workflow", patternTitle: "Put the boundary in the workflow.", patternBody: "Good automation is clear about what the system can do, what a person reviews, and what gets measured next.", patternItems: ["A real trigger from the current stack", "A review gate around sensitive output", "A monitoring loop after launch"], contactPrompt: "Tell us which repetitive workflow is costing the team time or trust.",
    faqs: [
      { question: "Do you replace our team with AI?", answer: "No. We design systems that remove repetitive work and keep people responsible for decisions, approvals, and sensitive outputs." },
      { question: "Can you connect AI to our existing tools?", answer: "Often, yes. We assess the systems already in use and choose existing SaaS, automation, or custom integration based on the real workflow." },
      { question: "Where should we start?", answer: "Start with one repetitive or costly workflow. We can map the current process and recommend the smallest sensible next step." },
      { question: "Can AI work with our private documents?", answer: "Often, yes. We can assess retrieval over your approved information and define access, review, and monitoring boundaries before implementation." },
      { question: "How do you stop an automation from making a bad decision?", answer: "We place human review around sensitive outputs, keep the workflow observable, and make the system fail visibly instead of silently." },
    ],
  },
};

export function getServiceDetail(slug: string) {
  return SERVICE_DETAILS[slug];
}
