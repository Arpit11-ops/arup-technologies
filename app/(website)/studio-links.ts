import { whatsappHrefFor } from "@/lib/utils";

export function studioHref(path = "") {
  return path ? `/${path}/` : "/";
}

export const studioProjectHref = (slug: string) => studioHref(`work/${slug}`);
export const studioServiceHref = (slug: string) => studioHref(`services/${slug}`);
export const studioBriefHref = `${studioHref("contact")}#project-brief`;
export const studioCallHref = whatsappHrefFor("Hi Arup, I’d like to book a free discovery call about a project. What times are available?");

export type StudioInquiryService = { slug: string; name: string };

export function studioInquiryLinks(service?: StudioInquiryService) {
  if (!service) return { call: studioCallHref, brief: studioBriefHref };

  return {
    call: whatsappHrefFor(`Hi Arup, I’d like a free discovery call about ${service.name}. What times are available?`),
    brief: `${studioHref("contact")}?service=${encodeURIComponent(service.slug)}#project-brief`,
  };
}
