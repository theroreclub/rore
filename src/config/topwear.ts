export const topwearStyles = [
  { slug: "oversized-tees", label: "Oversized tees" },
  { slug: "acid-wash-tees", label: "Acid-wash tees" },
  { slug: "terry-tees", label: "Terry tees" },
  { slug: "hoodies", label: "Hoodies" },
  { slug: "tees", label: "T-shirts" },
] as const;

export function topwearStyle(product: { name: string; slug: string; category: { slug: string } }) {
  if (product.category.slug === "accessories") return;
  const text = (product.name + " " + product.slug).replaceAll("-", " ");
  if (/\bhoodies?\b/i.test(text)) return "hoodies";
  if (!/\b(tees?|t ?shirts?)\b/i.test(text)) return;
  if (/acid wash/i.test(text)) return "acid-wash-tees";
  if (/\bterry\b/i.test(text)) return "terry-tees";
  if (/\boversized\b/i.test(text)) return "oversized-tees";
  return "tees";
}
