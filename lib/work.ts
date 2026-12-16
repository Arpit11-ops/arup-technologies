type WorkMedia = {
  src: string;
  alt: string;
  width: number;
  height: number;
  fit?: "cover" | "contain";
};

export type WorkProject = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  role: string;
  services: string[];
  group: "Websites" | "Software" | "Marketing" | "Commerce operations";
  media: [WorkMedia, WorkMedia, ...WorkMedia[]];
  liveHref?: string;
  featured: boolean;
};

export type LandingWorkProject = {
  slug: string;
  name: string;
  shortName: string;
  category: string;
  role: string;
  media: {
    src: string;
    alt: string;
  };
};

export const BEOSAM_STOREFRONT = {
  src: "/work/snapshots/beosam-desktop.webp",
  alt: "Beosam’s live Shopify storefront featuring its Signature collection",
  width: 1440,
  height: 810,
};

export const BEOSAM_MOBILE_STOREFRONT = {
  src: "/work/snapshots/beosam-mobile.webp",
  alt: "Beosam’s mobile Shopify storefront with its Signature collection and shopping categories",
  width: 585,
  height: 1266,
};

export const BEOSAM_AJIO_URL = "https://www.ajio.com/b/beosam";

export function workProjectHref(slug: string) {
  return slug === "beosam" ? "/work/beosam/" : `/work/#${slug}`;
}

export const LANDING_WORK: LandingWorkProject[] = [
  {
    slug: "hrms",
    name: "Human Resource Management System",
    shortName: "HRMS",
    category: "HR operations software",
    role: "Product design and software development by Arup.",
    media: {
      src: "/work/hrms-dashboard-sanitized.webp",
      alt: "Sanitized Human Resource Management System dashboard with workforce activity and attendance information",
    },
  },
  {
    slug: "employee-management-system",
    name: "Employee Management System",
    shortName: "Employee System",
    category: "Workforce operations software",
    role: "Product design and software development by Arup.",
    media: {
      src: "/work/employee-management-dashboard-sanitized.webp",
      alt: "Sanitized Employee Management System dashboard with employee monitoring and operations information",
    },
  },
  {
    slug: "urban-saints",
    name: "Urban Saints",
    shortName: "Urban Saints",
    category: "Corporate wellness website",
    role: "Website design by Arup.",
    media: {
      src: "/work/urban-saints-website.webp",
      alt: "Urban Saints corporate wellness website home page",
    },
  },
  {
    slug: "jkuber",
    name: "JKuber",
    shortName: "JKuber",
    category: "Professional services website",
    role: "Website design by Arup.",
    media: {
      src: "/work/snapshots/jkuber-desktop.webp",
      alt: "JKuber professional services website home page",
    },
  },
  {
    slug: "nomorechemfear",
    name: "NoMoreChemFear",
    shortName: "NoMoreChemFear",
    category: "Education website",
    role: "Website strategy, interface design, and development.",
    media: {
      src: "/work/snapshots/nomorechemfear-desktop.webp",
      alt: "NoMoreChemFear website hero introducing its confidence-led chemistry coaching approach",
    },
  },
  {
    slug: "content-studio",
    name: "Content Studio",
    shortName: "Content Studio",
    category: "AI product system",
    role: "Product strategy, AI workflow design, development and day-to-day operation.",
    media: {
      src: "/work/content-studio-product-system.webp",
      alt: "Concept artwork of a Content Studio workspace across desktop and tablet",
    },
  },
];

export const WORK_PROJECTS: WorkProject[] = [
  {
    slug: "nomorechemfear",
    name: "NoMoreChemFear",
    category: "Education website",
    summary:
      "A focused chemistry-coaching website designed to turn anxious interest into confident demo-class enquiries.",
    role: "Website strategy, interface design, and development.",
    services: ["Website strategy", "UI design", "Development"],
    group: "Websites",
    media: [
      {
        src: "/work/snapshots/nomorechemfear-desktop.webp",
        alt: "NoMoreChemFear website hero introducing its confidence-led chemistry coaching approach",
        width: 1440,
        height: 810,
      },
      {
        src: "/work/snapshots/nomorechemfear-mobile.webp",
        alt: "NoMoreChemFear’s mobile homepage with chemistry coaching and demo-class links",
        width: 585,
        height: 1266,
        fit: "contain",
      },
    ],
    liveHref: "https://nomorechemfear.com/",
    featured: true,
  },
  {
    slug: "beosam",
    name: "Beosam",
    category: "Shopify & marketplace listings",
    summary:
      "Shopify storefront development, product catalogue work and marketplace listings for a clothing brand.",
    role: "Brand direction, Shopify theme design and development, catalogue and size-chart data, marketplace listings, operations software and ongoing maintenance.",
    services: ["Shopify development", "Catalogue management", "Marketplace listings", "Store maintenance"],
    group: "Commerce operations",
    media: [BEOSAM_STOREFRONT, { ...BEOSAM_MOBILE_STOREFRONT, fit: "contain" }],
    liveHref: "https://beosam.com/",
    featured: true,
  },
  {
    slug: "picl",
    name: "PICL",
    category: "Corporate website",
    summary:
      "A clear digital front door for a long-standing Indian IT systems integrator spanning infrastructure, security, drones, and robotics.",
    role: "Website design and development.",
    services: ["Information architecture", "UI design", "Development"],
    group: "Websites",
    media: [
      {
        src: "/work/snapshots/picl-desktop.webp",
        alt: "PICL website hero presenting the company as an IT systems integrator since 1995",
        width: 1440,
        height: 810,
      },
      {
        src: "/work/snapshots/picl-macbook.webp",
        alt: "PICL’s website shown on a MacBook",
        width: 1008,
        height: 672,
      },
    ],
    liveHref: "https://picl.co.in/",
    featured: true,
  },
  {
    slug: "content-studio",
    name: "Content Studio",
    category: "AI content workflow",
    summary:
      "An AI content production system for Brahhm’s organic food brands, with a claims check and founder approval before anything is made.",
    role: "Product strategy, AI workflow design, development and day-to-day operation.",
    services: ["AI workflow design", "Claims-safe content", "Content operations"],
    group: "Software",
    media: [
      {
        src: "/work/content-studio-product-system.webp",
        alt: "Concept artwork of a Content Studio workspace across desktop and tablet",
        width: 1568,
        height: 1003,
      },
      {
        src: "/work/snapshots/content-studio-office.webp",
        alt: "Concept artwork of Content Studio on a laptop in a studio workspace",
        width: 1008,
        height: 672,
      },
    ],
    featured: true,
  },
  {
    slug: "editing-studio",
    name: "Editing Studio",
    category: "Video and motion",
    summary:
      "Arup’s studio for video ads, reels and brand films, with motion built in code, AI footage where it helps, and checks before every delivery.",
    role: "Studio design, tooling and production of every piece.",
    services: ["Video ads", "Reels", "Motion graphics"],
    group: "Marketing",
    media: [
      {
        src: "/work/editing-studio-arup-film.webp",
        alt: "Frame from Arup Technologies’ capability film, made in Editing Studio, reading Ideas into infrastructure",
        width: 1080,
        height: 1080,
      },
      {
        src: "/work/editing-studio-contact-sheet.webp",
        alt: "Contact sheet of frames from Arup’s capability film, used to check every beat before rendering",
        width: 1120,
        height: 984,
      },
    ],
    featured: false,
  },
  {
    slug: "campaign-creative",
    name: "Campaign Creative",
    category: "Food and wellness marketing",
    summary:
      "Product-led campaign imagery built to make everyday food and wellness products feel immediate, distinctive, and ready to sell.",
    role: "Creative direction and campaign production.",
    services: ["Creative direction", "Campaign concepts", "Marketing production"],
    group: "Marketing",
    media: [
      {
        src: "/work/bakkit-marketing-creative.webp",
        alt: "BAKKIT millet-cookie campaign creative produced for Cave Man Foods",
        width: 1122,
        height: 1402,
        fit: "contain",
      },
      {
        src: "/work/marketing-greendipz-kung-pao.webp",
        alt: "Greendipz Kung Pao sauce campaign creative featuring roasted vegetables and sauce",
        width: 1254,
        height: 1254,
      },
      {
        src: "/work/marketing-health-fields-barley-flour.webp",
        alt: "Health Fields organic barley flour educational marketing creative",
        width: 1120,
        height: 1400,
      },
    ],
    featured: false,
  },
  {
    slug: "urban-saints",
    name: "Urban Saints",
    category: "Corporate wellness website",
    summary: "A digital presence designed for Urban Saints and its corporate wellness offering.",
    role: "Website design by Arup.",
    services: ["Website design"],
    group: "Websites",
    media: [
      {
        src: "/work/urban-saints-website.webp",
        alt: "Urban Saints corporate wellness website home page",
        width: 1675,
        height: 939,
      },
      {
        src: "/work/snapshots/urban-saints-website-preview.webp",
        alt: "Urban Saints’ corporate wellness website in a browser mockup",
        width: 1008,
        height: 672,
      },
    ],
    featured: false,
  },
  {
    slug: "valuewaves",
    name: "ValueWaves",
    category: "Business website",
    summary: "A clear, modern website presentation designed for ValueWaves.",
    role: "Website design by Arup.",
    services: ["Website design"],
    group: "Websites",
    media: [
      {
        src: "/work/snapshots/valuewaves-desktop.webp",
        alt: "ValueWaves business website home page",
        width: 1440,
        height: 810,
      },
      {
        src: "/work/snapshots/valuewaves-solutions.webp",
        alt: "ValueWaves’ digital growth and online presence solutions",
        width: 1008,
        height: 672,
      },
    ],
    liveHref: "https://valuewaves.in/",
    featured: false,
  },
  {
    slug: "surender-law-firm",
    name: "Surender Law Firm",
    category: "Professional services website",
    summary: "A professional website designed to present Surender Law Firm online.",
    role: "Website design by Arup.",
    services: ["Website design"],
    group: "Websites",
    media: [
      {
        src: "/work/surender-law-firm-website.webp",
        alt: "Surender Law Firm professional website home page",
        width: 1674,
        height: 939,
      },
      {
        src: "/work/snapshots/surender-law-firm-website-preview.webp",
        alt: "Surender Law Firm’s homepage in a browser mockup",
        width: 1008,
        height: 672,
      },
    ],
    featured: false,
  },
  {
    slug: "jkuber",
    name: "JKuber",
    category: "Professional services website",
    summary: "A website designed to present JKuber’s consulting services and direct visitors to a first consultation.",
    role: "Website design by Arup.",
    services: ["Website design"],
    group: "Websites",
    media: [
      {
        src: "/work/snapshots/jkuber-desktop.webp",
        alt: "JKuber professional services website home page",
        width: 1440,
        height: 810,
      },
      {
        src: "/work/snapshots/jkuber-tablet.webp",
        alt: "JKuber’s consulting website shown on a handheld tablet",
        width: 1008,
        height: 672,
      },
    ],
    liveHref: "https://jkuber.com/",
    featured: false,
  },
  {
    slug: "aalokik",
    name: "Aalokik",
    category: "Brand website",
    summary: "A brand-led website presentation designed for Aalokik.",
    role: "Website design by Arup.",
    services: ["Website design"],
    group: "Websites",
    media: [
      {
        src: "/work/aalokik-website.webp",
        alt: "Aalokik brand website home page",
        width: 1675,
        height: 939,
      },
      {
        src: "/work/snapshots/aalokik-website-preview.webp",
        alt: "Aalokik’s business website in a browser mockup",
        width: 1008,
        height: 672,
      },
    ],
    featured: false,
  },
  {
    slug: "kristell",
    name: "Kristell",
    category: "Telecom website",
    summary: "A website designed to present Kristell’s telecom services.",
    role: "Website design by Arup.",
    services: ["Website design"],
    group: "Websites",
    media: [
      {
        src: "/work/snapshots/kristell-desktop.webp",
        alt: "Kristell’s telecom services website homepage",
        width: 1440,
        height: 810,
      },
      {
        src: "/work/snapshots/kristell-services.webp",
        alt: "Kristell’s telecom services section",
        width: 1008,
        height: 672,
      },
    ],
    liveHref: "https://kristell.in/",
    featured: false,
  },
  {
    slug: "gt-drive",
    name: "GT Drive",
    category: "Electric vehicle brand website",
    summary:
      "A brand website for Houstan Innovations’ GT Drive electric scooters, with a page for every model, dealer applications and service support.",
    role: "Website design and development by Arup.",
    services: ["Website design", "Next.js development", "Dealer enquiry form"],
    group: "Websites",
    media: [
      {
        src: "/work/snapshots/gt-drive-desktop.webp",
        alt: "GT Drive website homepage featuring the GT Flying High electric scooter",
        width: 1424,
        height: 810,
      },
      {
        src: "/work/snapshots/gt-drive-mobile.webp",
        alt: "GT Drive website on a phone, showing the GT Flying High scooter",
        width: 390,
        height: 844,
        fit: "contain",
      },
    ],
    liveHref: "https://gtdrivepro.com/",
    featured: false,
  },
  {
    slug: "akash-tech",
    name: "Akash Technologies",
    category: "IT systems integrator website",
    summary:
      "A website presenting Akash Technologies’ IT infrastructure, security and connectivity services for enterprise and government.",
    role: "Website design and development by Arup.",
    services: ["Website design", "Next.js development"],
    group: "Websites",
    media: [
      {
        src: "/work/snapshots/akash-tech-desktop.webp",
        alt: "Akash Technologies website homepage introducing its enterprise IT services",
        width: 1424,
        height: 810,
      },
      {
        src: "/work/snapshots/akash-tech-mobile.webp",
        alt: "Akash Technologies website on a phone",
        width: 390,
        height: 844,
        fit: "contain",
      },
    ],
    liveHref: "https://akashtech.in.net/",
    featured: false,
  },
  {
    slug: "sonipat-news",
    name: "Sonipat News",
    category: "Hindi news website",
    summary:
      "A Hindi-language local news website for Sonipat district, with sections for local, national, world, politics and business news.",
    role: "WordPress design, development and hosting by Arup.",
    services: ["WordPress development", "News publishing", "Hosting"],
    group: "Websites",
    media: [
      {
        src: "/work/snapshots/sonipat-news-desktop.webp",
        alt: "Sonipat News homepage with the latest Hindi news stories",
        width: 1424,
        height: 810,
      },
      {
        src: "/work/snapshots/sonipat-news-mobile.webp",
        alt: "Sonipat News homepage on a phone",
        width: 390,
        height: 844,
        fit: "contain",
      },
    ],
    liveHref: "https://sonipatnews.in/",
    featured: false,
  },
  {
    slug: "hrms",
    name: "Human Resource Management System",
    category: "HR operations software",
    summary: "A human resource management system built and sold by Arup, shown with sanitized demonstration data.",
    role: "Product design and software development by Arup.",
    services: ["Product design", "Software development"],
    group: "Software",
    media: [
      {
        src: "/work/hrms-dashboard-sanitized.webp",
        alt: "Sanitized Human Resource Management System dashboard with fictional workforce data",
        width: 1754,
        height: 896,
      },
      {
        src: "/work/snapshots/hrms-monitor.webp",
        alt: "The HR management dashboard displayed on a monitor in a workplace mockup",
        width: 1008,
        height: 672,
      },
    ],
    featured: false,
  },
  {
    slug: "employee-management-system",
    name: "Employee Management System",
    category: "Workforce operations software",
    summary: "An employee management system built and sold by Arup, shown with sanitized demonstration data.",
    role: "Product design and software development by Arup.",
    services: ["Product design", "Software development"],
    group: "Software",
    media: [
      {
        src: "/work/employee-management-dashboard-sanitized.webp",
        alt: "Sanitized Employee Management System dashboard with fictional employee data",
        width: 1764,
        height: 892,
      },
      {
        src: "/work/snapshots/employee-management-overview.webp",
        alt: "A closer view of the sanitized employee management dashboard’s workforce metrics and alerts",
        width: 1008,
        height: 672,
      },
    ],
    featured: false,
  },
];

export const FEATURED_WORK = WORK_PROJECTS.filter((project) => project.featured);
