import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book a Demo",
  description: "Book a free demo of Budgetree's loyalty, rewards, payouts and API platform with our team.",
  alternates: { canonical: "/demo" },
  openGraph: { title: "Book a Demo", description: "Book a free demo of Budgetree's loyalty, rewards, payouts and API platform with our team.", url: "/demo" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
