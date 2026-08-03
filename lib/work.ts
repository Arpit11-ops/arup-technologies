export type WorkProject = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  role: string;
  services: string[];
  group: "Websites" | "Software" | "Marketing" | "Commerce operations";
  media: {
    src: string;
    alt: string;
    width: number;
    height: number;
    fit?: "cover" | "contain";
  }[];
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
      src: "/work/jkuber-website.webp",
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
      src: "/work/nomorechemfear-website-hero.webp",
      alt: "NoMoreChemFear website hero introducing its confidence-led chemistry coaching approach",
    },
  },
  {
    slug: "content-studio",
    name: "Content Studio",
    shortName: "Content Studio",
    category: "AI product system",
    role: "Product strategy, workflow design, interface design, and development.",
    media: {
      src: "/work/content-studio-product-system.webp",
      alt: "Content Studio shown across desktop and tablet with its human-review workflow",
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
        src: "/work/nomorechemfear-website-hero.webp",
        alt: "NoMoreChemFear website hero introducing its confidence-led chemistry coaching approach",
        width: 1800,
        height: 720,
      },
    ],
    liveHref: "https://nomorechemfear.com/",
    featured: true,
  },
  {
    slug: "beosam",
    name: "Beosam",
    category: "Shopify operations",
    summary:
      "Ongoing maintenance and storefront support for a live premium clothing store built by another team and now managed by Arup.",
    role: "Shopify maintenance, technical support, and storefront operations.",
    services: ["Shopify maintenance", "Technical support", "Store operations"],
    group: "Commerce operations",
    media: [
      {
        src: "/work/beosam-shopify-storefront.webp",
        alt: "Beosam Shopify storefront showing its current end-of-season collection campaign",
        width: 1280,
        height: 720,
      },
    ],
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
        src: "/work/picl-website-updated.webp",
        alt: "PICL website hero presenting the company as an IT systems integrator since 1995",
        width: 1274,
        height: 717,
      },
    ],
    liveHref: "https://picl.co.in/",
    featured: true,
  },
  {
    slug: "content-studio",
    name: "Content Studio",
    category: "AI product system",
    summary:
      "An AI-assisted marketing operations system that connects planning, production, claims review, assets, and performance signals.",
    role: "Product strategy, workflow design, interface design, and development.",
    services: ["Product strategy", "AI workflow design", "Product development"],
    group: "Software",
    media: [
      {
        src: "/work/content-studio-product-system.webp",
        alt: "Content Studio shown across desktop and tablet with its human-review workflow",
        width: 1568,
        height: 1003,
      },
    ],
    featured: true,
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
        src: "/work/valuewaves-website.webp",
        alt: "ValueWaves business website home page",
        width: 1674,
        height: 939,
      },
    ],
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
    ],
    featured: false,
  },
  {
    slug: "jkuber",
    name: "JKuber",
    category: "Professional services website",
    summary: "A high-contrast professional services website designed for JKuber.",
    role: "Website design by Arup.",
    services: ["Website design"],
    group: "Websites",
    media: [
      {
        src: "/work/jkuber-website.webp",
        alt: "JKuber professional services website home page",
        width: 1674,
        height: 939,
      },
    ],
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
    ],
    featured: false,
  },
  {
    slug: "kristell",
    name: "Kristell",
    category: "Commerce website",
    summary: "A commerce website experience designed for Kristell.",
    role: "Website design by Arup.",
    services: ["Website design"],
    group: "Websites",
    media: [
      {
        src: "/work/kristell-website.webp",
        alt: "Kristell commerce website home page",
        width: 1675,
        height: 939,
      },
    ],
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
    ],
    featured: false,
  },
];

export const FEATURED_WORK = WORK_PROJECTS.filter((project) => project.featured);
