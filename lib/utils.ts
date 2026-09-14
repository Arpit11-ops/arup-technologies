import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export const WHATSAPP_NUMBER = "918950621169";

function encodeWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_HREF = encodeWhatsAppUrl(
  "Hi Arup — I'd like to talk about my digital stack.",
);

export function whatsappHrefFor(message: string) {
  return encodeWhatsAppUrl(message);
}

export const CONTACT_EMAIL = "contact@aruptechnologies.com";

export const SITE_URL = "https://www.aruptechnologies.com";
export const SITE_NAME = "Arup Technologies";

export function assetPath(path: string) {
  return path;
}
