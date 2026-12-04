import type { Metadata } from "next";
import { SERVICES, getService } from "@/data/services";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

/* Served at the old budgetree.in short URL (e.g. /supergift) via a rewrite,
   so the canonical points there. */
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const s = getService(params.slug);
  if (!s) return {};
  return {
    title: `${s.name} - ${s.tagline}`,
    description: s.desc,
    alternates: { canonical: `/${s.slug}` },
    openGraph: { title: `${s.name} | Budgetree`, description: s.desc, url: `/${s.slug}` },
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
