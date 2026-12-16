import type { ComponentType } from "react";
import { BEOSAM_DESCRIPTION, BEOSAM_FAQS, BEOSAM_INTRO, BEOSAM_TITLE, BeosamCaseStudy } from "./beosam-case-study";
import { CONTENT_STUDIO_DESCRIPTION, CONTENT_STUDIO_FAQS, CONTENT_STUDIO_INTRO, CONTENT_STUDIO_TITLE, ContentStudioCaseStudy } from "./content-studio-case-study";
import { EDITING_STUDIO_DESCRIPTION, EDITING_STUDIO_FAQS, EDITING_STUDIO_INTRO, EDITING_STUDIO_TITLE, EditingStudioCaseStudy } from "./editing-studio-case-study";

/** Long-form case studies. Projects without an entry render the standard summary page. */
export type CaseStudy = {
  title: string;
  description: string;
  intro: string;
  faqs: readonly { question: string; answer: string }[];
  Body: ComponentType;
};

export const CASE_STUDIES: Record<string, CaseStudy> = {
  beosam: { title: BEOSAM_TITLE, description: BEOSAM_DESCRIPTION, intro: BEOSAM_INTRO, faqs: BEOSAM_FAQS, Body: BeosamCaseStudy },
  "content-studio": { title: CONTENT_STUDIO_TITLE, description: CONTENT_STUDIO_DESCRIPTION, intro: CONTENT_STUDIO_INTRO, faqs: CONTENT_STUDIO_FAQS, Body: ContentStudioCaseStudy },
  "editing-studio": { title: EDITING_STUDIO_TITLE, description: EDITING_STUDIO_DESCRIPTION, intro: EDITING_STUDIO_INTRO, faqs: EDITING_STUDIO_FAQS, Body: EditingStudioCaseStudy },
};
