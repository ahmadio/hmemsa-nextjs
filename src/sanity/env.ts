// The Sanity project ID and dataset are public identifiers (they ship in
// the browser bundle via NEXT_PUBLIC_*), so fall back to the production
// values when the env vars are absent. This keeps `next build` from
// failing during static generation if the hosting env vars are missing,
// while still letting env vars override (e.g. preview datasets).
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "fz61ddpv";

// Values you may additionally want to configure globally
export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-07-11";
