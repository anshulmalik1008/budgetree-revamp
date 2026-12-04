import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CATEGORIES, getCategory } from "@/data/portfolio";
import { CategoryView } from "@/components/portfolio/PlatformViews";

export const dynamicParams = false;

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }));
}

export function generateMetadata({ params }: { params: { category: string } }): Metadata {
  const c = getCategory(params.category);
  if (!c) return {};
  const title = `${c.name} - ${c.offerings.map((o) => o.name).slice(0, 3).join(", ")}`;
  return {
    title,
    description: c.desc,
    alternates: { canonical: `/platform/${c.slug}` },
    openGraph: { title, description: c.desc, url: `/platform/${c.slug}` },
  };
}

export default function Page({ params }: { params: { category: string } }) {
  if (!getCategory(params.category)) notFound();
  return <CategoryView slug={params.category} />;
}
