import "server-only";

// The merchant enters rupees. Order calculations use integer paise.
const rupees = process.env.FREE_SHIPPING_THRESHOLD?.trim() || "1999";
const paise = Math.round(Number(rupees) * 100);
if (!/^\d+(?:\.\d{1,2})?$/.test(rupees) || !Number.isSafeInteger(paise)) {
  throw new Error("FREE_SHIPPING_THRESHOLD must be a non-negative rupee amount with at most two decimal places.");
}

function duration(value: string | undefined, placeholder: string) {
  const days = value?.trim() || placeholder;
  return /\bdays?\b/i.test(days) ? days : `${days} working ${days === "1" ? "day" : "days"}`;
}

export const freeShippingThreshold = paise;
export const dispatchEstimate = duration(process.env.DISPATCH_DAYS, "[DISPATCH_DAYS]");
export const deliveryEstimate = duration(process.env.DELIVERY_DAYS, "[DELIVERY_DAYS]");
