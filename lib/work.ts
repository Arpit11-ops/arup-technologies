export type WorkProject = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  role: string;
  services: string[];
  media: {
    src: string;
    alt: string;
    width: number;
    height: number;
  }[];
  liveHref?: string;
  featured: boolean;
};

export const WORK_PROJECTS: WorkProject[] = [
  {
    slug: "nomorechemfear",
    name: "NoMoreChemFear",
    category: "Education website",
    summary:
      "A focused chemistry-coaching website designed to turn anxious interest into confident demo-class enquiries.",
    role: "Website strategy, interface design, and development.",
    services: ["Website strategy", "UI design", "Development"],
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
    media: [
      {
        src: "/work/bakkit-marketing-creative.webp",
        alt: "BAKKIT millet-cookie campaign creative produced for Cave Man Foods",
        width: 1122,
        height: 1402,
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
];

export const FEATURED_WORK = WORK_PROJECTS.filter((project) => project.featured);
