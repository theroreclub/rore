export const shopCategories = [
  { slug: "anime-oversized", label: "Anime" },
  { slug: "streetwear", label: "Streetwear" },
  { slug: "fandom", label: "Fandom" },
  { slug: "accessories", label: "Accessories" },
] as const;

export function categoryLabel(slug: string, fallback: string) {
  return shopCategories.find(category => category.slug === slug)?.label ?? fallback;
}
