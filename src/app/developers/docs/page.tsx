import type { Metadata } from "next";
import DeveloperHub from "@/components/DeveloperHub";

export const metadata: Metadata = {
  title: "Developer Documentation",
  description: "Build rewards, payouts, gift cards, travel, bill payments and verification into your product with Budgetree's APIs, SDK and white-label portals.",
  alternates: { canonical: "/developers/docs" },
  openGraph: { title: "Developer Documentation | Budgetree", description: "Build rewards, payouts, gift cards, travel, bill payments and verification into your product with Budgetree's APIs, SDK and white-label portals.", url: "/developers/docs" },
};

export default function Page() {
  return <DeveloperHub focus="docs" />;
}
