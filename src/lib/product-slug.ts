export function productSlug(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 100).replace(/^-|-$/g, "");
}

export function importSlug(name: string, designId: string, taken: Set<string>) {
  const title = productSlug(name);
  const base = title.length >= 2 && !/^qikink(?:-\d+)?$/.test(title) ? title : `design-${designId}`;
  let slug = base;
  let attempt = 0;
  while (taken.has(slug)) {
    const suffix = `-${designId}${attempt ? "-" + attempt : ""}`;
    slug = base.slice(0, 100 - suffix.length).replace(/-$/, "") + suffix;
    attempt++;
  }
  taken.add(slug);
  return slug;
}
