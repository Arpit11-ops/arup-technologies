import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "./utils";

type PageMetadata = {
  path: string;
  title: string;
  description: string;
  image?: { src: string; alt: string };
};

export function siteMetadata({ path, title, description, image }: PageMetadata): Metadata {
  const preview = image ?? { src: "/generated/hero-systems.webp", alt: "Arup Technologies digital systems capability study" };

  return {
    title,
    description,
    alternates: {
      canonical: path,
      ...(path === "/" && {
        types: {
          "text/plain": [{ url: "/llms.txt", title: "Arup Technologies site guide" }],
          "text/markdown": [{ url: "/AGENTS.md", title: "Arup Technologies public agent guide" }],
        },
      }),
    },
    openGraph: {
      title, description, url: `${SITE_URL}${path}`, type: "website", siteName: SITE_NAME, locale: "en_IN",
      images: [{ url: preview.src, alt: preview.alt }],
    },
    twitter: { card: "summary_large_image", title, description, images: [preview.src] },
  };
}

/** FAQPage markup for questions rendered visibly on the same page. */
export function faqPageData(faqs: readonly { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

export function breadcrumbData(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: `${SITE_URL}${path}`,
    })),
  };
}
