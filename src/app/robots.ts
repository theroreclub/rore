import type { MetadataRoute } from "next";
import { storeOrigin } from "@/lib/store-metadata";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/admin", "/legacy-products/"] },
    sitemap: new URL("/sitemap.xml", storeOrigin).href,
  };
}
