import type { Metadata } from "next";

const title = "Industry Solutions - Loyalty, Rewards & Payouts for Every Industry";
const description =
  "Budgetree solutions for banks, fintech, insurance, FMCG, retail, electronics, telecom, travel, building materials, automotive, agri, pharma, manufacturing, energy, real estate, IT and education.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/solutions" },
  openGraph: { title, description, url: "/solutions" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
