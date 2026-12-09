import type { NextConfig } from "next";

type RemotePattern = NonNullable<
  NonNullable<NextConfig["images"]>["remotePatterns"]
>[number];

/** Allow next/image to optimize files served from the configured Supabase Storage. */
function supabaseImagePatterns(): RemotePattern[] {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!supabaseUrl) return [];
  try {
    const { protocol, hostname, port } = new URL(supabaseUrl);
    return [
      {
        protocol: protocol.replace(":", "") as "http" | "https",
        hostname,
        port,
        pathname: "/storage/v1/object/public/**",
      },
    ];
  } catch {
    return [];
  }
}

const nextConfig: NextConfig = {
  // output: "standalone",
  // Cache Components / partial prefetching are not used in this project
  // (DB-driven storefront reads happen at request time); keep the classic
  // dynamic model with prerendered static pages where possible.
  cacheComponents: false,
  // Classic WordPress probe paths land on the “not WordPress” page.
  async redirects() {
    return [
      {
        source: "/wp-admin/:path+",
        destination: "/wp-admin",
        permanent: false,
      },
      { source: "/wp-login.php", destination: "/wp-login", permanent: false },
      { source: "/wp-config.php", destination: "/wp-config", permanent: false },
    ];
  },
  // Bundle public/ (product photos etc.) into the standalone output — the
  // files are referenced at runtime via DB data, so the build can't trace
  // them automatically.
  outputFileTracingIncludes: {
    "/*": ["./public/**/*"],
  },
  images: {
    // A local Supabase (docker) is only reachable via a loopback address.
    dangerouslyAllowLocalIP: process.env.NODE_ENV !== "production",
    remotePatterns: [
      // Supabase Storage behind the self-hosted gateway
      ...supabaseImagePatterns(),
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
