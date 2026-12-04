import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Simple, transparent pricing for Budgetree's rewards, loyalty and payout platform.",
  alternates: { canonical: "/pricing" },
  openGraph: { title: "Pricing", description: "Simple, transparent pricing for Budgetree's rewards, loyalty and payout platform.", url: "/pricing" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
