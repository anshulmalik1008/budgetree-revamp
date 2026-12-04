import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Budgetree",
  description: "Talk to Budgetree about loyalty programs, reward stores, payouts, APIs, fintech app development and corporate gifting. Sales: sales@budgetree.in.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact Budgetree", description: "Talk to Budgetree about loyalty programs, reward stores, payouts, APIs, fintech app development and corporate gifting. Sales: sales@budgetree.in.", url: "/contact" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
