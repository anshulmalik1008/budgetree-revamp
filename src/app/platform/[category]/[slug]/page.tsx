import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CATEGORIES, getOffering } from "@/data/portfolio";
import { OfferingView } from "@/components/portfolio/PlatformViews";

export const dynamicParams = false;

export function generateStaticParams() {
  return CATEGORIES.flatMap((c) => c.offerings.map((o) => ({ category: c.slug, slug: o.slug })));
}

type P = { params: { category: string; slug: string } };

export function generateMetadata({ params }: P): Metadata {
  const hit = getOffering(params.category, params.slug);
  if (!hit) return {};
  const { category: c, offering: o } = hit;
  const url = `/platform/${c.slug}/${o.slug}`;
  return {
    title: `${o.name} - ${c.name}`,
    description: o.desc,
    alternates: { canonical: url },
    openGraph: { title: `${o.name} | Budgetree`, description: o.desc, url },
  };
}

export default function Page({ params }: P) {
  const hit = getOffering(params.category, params.slug);
  if (!hit) notFound();
  const { category: c, offering: o } = hit;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: o.name,
        description: o.desc,
        provider: { "@type": "Organization", name: "Budgetree Technology Pvt. Ltd.", url: "https://budgetree.in" },
        areaServed: "IN",
        category: c.name,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://budgetree.in/" },
          { "@type": "ListItem", position: 2, name: "Products", item: "https://budgetree.in/platform" },
          { "@type": "ListItem", position: 3, name: c.name, item: `https://budgetree.in/platform/${c.slug}` },
          { "@type": "ListItem", position: 4, name: o.name, item: `https://budgetree.in/platform/${c.slug}/${o.slug}` },
        ],
      },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <OfferingView category={c.slug} slug={o.slug} />
    </>
  );
}
