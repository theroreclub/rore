import type { Metadata } from "next";
import { SITE_NAME } from "@/config/site";

export const storeOrigin = new URL(process.env.SITE_URL || "https://www.theroreclub.in").origin;

export function storeMetadata(title: string, description: string, path: string, image = "/images/off-the-page.webp"): Metadata {
  const url = new URL(path, storeOrigin).href;
  const images = [new URL(image, storeOrigin).href];
  return {
    title, description, alternates: { canonical: url },
    openGraph: { type: "website", siteName: SITE_NAME, locale: "en_IN", title, description, url, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
