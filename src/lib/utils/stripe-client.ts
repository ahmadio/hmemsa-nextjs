import { loadStripe, Stripe } from "@stripe/stripe-js";

// NOTE: do not throw at module level when the publishable key is missing.
// This module is imported by server route code (for DONATION_TYPE), and
// `next build` imports route modules while collecting page data — a
// module-level throw would fail the build. The key is only needed when
// getStripe() runs in the browser.

// Define donation types
export const DONATION_TYPE = {
  ONE_TIME: "one_time",
  RECURRING: "recurring",
} as const;

// Types for donation data
export interface DonationData {
  amount: number;
  currency: string;
  frequency: (typeof DONATION_TYPE)[keyof typeof DONATION_TYPE];
  project?: string;
  name: string;
  email: string;
  message?: string;
}

let stripePromise: Promise<Stripe | null>;
export const getStripe = () => {
  if (!stripePromise) {
    if (!process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY) {
      throw new Error("NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY is not set");
    }
    stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);
  }
  return stripePromise;
};
