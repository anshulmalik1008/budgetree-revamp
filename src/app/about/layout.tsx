import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Budgetree - Rewards, Loyalty & Payments Company Since 2019",
  description: "Budgetree is an Indian fintech building loyalty, rewards, payouts, APIs and business software since 2019. FACE member, ISO/IEC 27001:2022 certified and DPIIT recognised.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About Budgetree - Rewards, Loyalty & Payments Company Since 2019", description: "Budgetree is an Indian fintech building loyalty, rewards, payouts, APIs and business software since 2019. FACE member, ISO/IEC 27001:2022 certified and DPIIT recognised.", url: "/about" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
