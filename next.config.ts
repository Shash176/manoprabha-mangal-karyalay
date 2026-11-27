import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  // Bundle the SQLite file into every serverless function's trace — Prisma
  // references it via a runtime connection string, so Next's static import
  // tracing can't discover it on its own.
  outputFileTracingIncludes: {
    "/**": ["./dev.db"],
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "fastly.picsum.photos" },
      { protocol: "https", hostname: "images.unsplash.com" },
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
