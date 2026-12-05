import { business } from "@/config/business";

export function SupportEmail() {
  return business.email ? <a href={`mailto:${business.email}`}>{business.email}</a> : null;
}

export function WhatsApp() {
  return business.whatsapp ? <a href={business.whatsapp.href}>{business.whatsapp.label}</a> : null;
}
