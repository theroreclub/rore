import "server-only";

const email = process.env.SUPPORT_EMAIL?.trim();
const phone = process.env.WHATSAPP_NUMBER?.trim();
const internationalNumber = phone?.replace(/[\s()-]/g, "");

export const business = {
  name: process.env.LEGAL_BUSINESS_NAME?.trim() || "[LEGAL_BUSINESS_NAME]",
  address: process.env.BUSINESS_ADDRESS?.trim() || "[BUSINESS_ADDRESS]",
  gstin: process.env.GSTIN?.trim() || "[GSTIN]",
  grievanceOfficer: process.env.GRIEVANCE_OFFICER?.trim() || "[GRIEVANCE_OFFICER]",
  email: email && /^[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+$/.test(email) ? email : null,
  whatsapp: internationalNumber && /^\+?[1-9]\d{7,14}$/.test(internationalNumber)
    ? { label: phone, href: `https://wa.me/${internationalNumber.replace(/^\+/, "")}` } : null,
};
