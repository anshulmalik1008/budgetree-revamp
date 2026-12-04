import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Newsroom",
  description: "Latest launches, partnerships and announcements from Budgetree.",
  alternates: { canonical: "/news-page" },
  openGraph: { title: "Newsroom", description: "Latest launches, partnerships and announcements from Budgetree.", url: "/news-page" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
