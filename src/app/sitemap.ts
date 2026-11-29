import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { publicCategories, publicProducts } from "@/lib/public-catalog";
import { storeOrigin } from "@/lib/store-metadata";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const [categories, products] = await Promise.all([publicCategories(), publicProducts()]);
  const paths = [
    "/", "/products", "/about", "/contact", "/faq", "/size-guide", "/terms", "/privacy", "/refund-policy", "/shipping-policy",
    ...categories.map(({ slug }) => `/products?category=${encodeURIComponent(slug)}`),
    ...products.map(({ slug }) => `/products/${slug}`),
  ];
  return paths.map(path => ({ url: new URL(path, storeOrigin).href }));
}
