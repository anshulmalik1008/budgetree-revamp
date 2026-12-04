import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Industry Solutions - BFSI, Retail, Travel, Healthcare, Auto & More",
  description: "Rewards, loyalty and payout programs for BFSI, retail, travel, healthcare, education, oil & gas, automotive, IT, consumer goods and real estate.",
  alternates: { canonical: "/solutions" },
  openGraph: { title: "Industry Solutions - BFSI, Retail, Travel, Healthcare, Auto & More", description: "Rewards, loyalty and payout programs for BFSI, retail, travel, healthcare, education, oil & gas, automotive, IT, consumer goods and real estate.", url: "/solutions" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
