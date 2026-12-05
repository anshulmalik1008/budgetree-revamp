import type { Metadata } from "next";
import DeveloperHub from "@/components/DeveloperHub";

export const metadata: Metadata = {
  title: "Integration Guide",
  description: "How to integrate Budgetree: REST APIs, embedded reward store SDK or white-label portal - from sandbox access to production.",
  alternates: { canonical: "/developers/integration" },
  openGraph: { title: "Integration Guide | Budgetree", description: "How to integrate Budgetree: REST APIs, embedded reward store SDK or white-label portal - from sandbox access to production.", url: "/developers/integration" },
};

export default function Page() {
  return <DeveloperHub focus="integration" />;
}
