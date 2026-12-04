import type { Metadata } from "next";
import { PlatformIndex } from "@/components/portfolio/PlatformViews";

export const metadata: Metadata = {
  title: "Products - Loyalty, Rewards, Payouts, APIs & Business Software",
  description:
    "Explore Budgetree's full portfolio: channel and customer loyalty, reward store, QR cashback, payouts, bill payments, gift card and travel APIs, fintech app development, FSA, CRM, ERP, HRMS and corporate gifting.",
  alternates: { canonical: "/platform" },
};

export default function Page() {
  return <PlatformIndex />;
}
