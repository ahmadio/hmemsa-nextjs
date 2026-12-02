import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // NOTE: no `output: "standalone"` — that mode targets self-hosted
  // Docker deployments. This site deploys on Vercel, which builds its
  // own output; standalone only adds tracing differences between
  // local and Vercel builds.
  // The home page prerenders at build time and fetches Sanity content.
  // The default 60s per-page static generation timeout is tight if the
  // CMS is slow from the build region; 180s keeps builds resilient.
  staticPageGenerationTimeout: 180,
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    unoptimized: true,
    domains: ["cdn.sanity.io", "via.placeholder.com"],
  },
  webpack: (config, { isServer }) => {
    // Ensure source maps are generated
    if (!isServer) {
      config.devtool = "source-map";
    }
    return config;
  },

  reactStrictMode: true,
  // pageExtensions: [
  //   "page.tsx",
  //   "page.ts",
  //   "page.js",
  //   "page.jsx",
  //   // FIXME: Next.js has a bug which does not resolve not-found.page.tsx correctly
  //   // Instead, use `not-found.ts` as a workaround
  //   // "ts" is required to resolve `not-found.ts`
  //   // https://github.com/vercel/next.js/issues/65447
  //   "ts",
  // ],

  // webpack: (config, { dev, isServer }) => {
  //   // Disable source maps in development
  //   if (dev) {
  //     config.devtool = "eval";
  //   }
  //   return config;
  // },
};

export default nextConfig;
