import type { Metadata } from "next";
import { LoyaltyIndex } from "@/components/LoyaltySolutionsView";

export const metadata: Metadata = {
  title: "Loyalty, Promotions & Rewards Solutions",
  description: "Explore Budgetree solutions for consumer promotions, store activations, rewards and channel loyalty.",
  alternates: { canonical: "/loyalty" },
  openGraph: { url: "/loyalty" },
};

export default function Page() {
  return <LoyaltyIndex />;
}
