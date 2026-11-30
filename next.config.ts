import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // Cache Components / partial prefetching are not used in this project
  // (DB-driven storefront reads happen at request time); keep the classic
  // dynamic model with prerendered static pages where possible.
  cacheComponents: false,
  // Bundle public/ (product photos etc.) into the standalone output — the
  // files are referenced at runtime via DB data, so the build can't trace
  // them automatically.
  outputFileTracingIncludes: {
    "/*": ["./public/**/*"],
  },
  images: {
    remotePatterns: [
      // Supabase Storage behind the self-hosted gateway
      { protocol: "http", hostname: "localhost" },
      { protocol: "http", hostname: "127.0.0.1" },
      { protocol: "https", hostname: "**" },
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
