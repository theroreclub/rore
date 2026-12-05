import "server-only";

const email = process.env.SUPPORT_EMAIL?.trim();
const phone = process.env.WHATSAPP_NUMBER?.trim();
const internationalNumber = phone?.replace(/[\s()-]/g, "");
function configured(value: string | undefined) {
  const text = value?.trim();
  return text && !/^\[[A-Z_]+\]$/.test(text) ? text : null;
}

export const business = {
  name: configured(process.env.LEGAL_BUSINESS_NAME),
  address: configured(process.env.BUSINESS_ADDRESS),
  gstin: configured(process.env.GSTIN),
  grievanceOfficer: configured(process.env.GRIEVANCE_OFFICER),
  email: email && /^[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+$/.test(email) ? email : null,
  whatsapp: internationalNumber && /^\+?[1-9]\d{7,14}$/.test(internationalNumber)
    ? { label: phone, href: `https://wa.me/${internationalNumber.replace(/^\+/, "")}` } : null,
};
