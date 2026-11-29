import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  devIndicators: false,
  poweredByHeader: false,
  async rewrites() {
    return { beforeFiles: [{
      source: "/products/qikink-:designId(\\d+)",
      destination: "/legacy-products/:designId",
    }], afterFiles: [], fallback: [] };
  },
  async headers() {
    const privatePages = ["/login", "/signup", "/account/:path*", "/orders/:path*", "/checkout/:path*"];
    return [...privatePages.map(source => ({ source, headers: [{ key: "X-Robots-Tag", value: "noindex" }] })), {
      source: "/:path*",
      headers: [
        { key: "Content-Security-Policy", value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      ],
    }];
  },
  partialPrefetching: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
