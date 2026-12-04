import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog - Loyalty, Rewards, Payouts & Payments Insights",
  description: "Guides and insights on loyalty programs, UPI cashback, payout APIs, corporate gifting and employee engagement in India.",
  alternates: { canonical: "/blog" },
  openGraph: { title: "Blog - Loyalty, Rewards, Payouts & Payments Insights", description: "Guides and insights on loyalty programs, UPI cashback, payout APIs, corporate gifting and employee engagement in India.", url: "/blog" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
