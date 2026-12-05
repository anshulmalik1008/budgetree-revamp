import type { Metadata } from "next";
import DeveloperHub from "@/components/DeveloperHub";

export const metadata: Metadata = {
  title: "API Reference",
  description: "Budgetree API catalogue: gift card, travel, bill payment and recharge, digital gold and silver, merchandise, verification and payout APIs.",
  alternates: { canonical: "/developers/api-reference" },
  openGraph: { title: "API Reference | Budgetree", description: "Budgetree API catalogue: gift card, travel, bill payment and recharge, digital gold and silver, merchandise, verification and payout APIs.", url: "/developers/api-reference" },
};

export default function Page() {
  return <DeveloperHub focus="reference" />;
}
