import type { Metadata } from "next";
import { LEGAL, getLegal } from "@/data/legal";

export function generateStaticParams() {
  return LEGAL.map((l) => ({ slug: l.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const l = getLegal(params.slug);
  if (!l) return {};
  const path = `/${l.slug.replace(/-/g, "")}`;
  return { title: l.title, description: l.intro.slice(0, 160), alternates: { canonical: path } };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
