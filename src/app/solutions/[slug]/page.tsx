import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { INDUSTRIES_FULL, getIndustry } from "@/data/industries";
import { IndustryView } from "@/components/portfolio/SolutionViews";

export function generateStaticParams() {
  return INDUSTRIES_FULL.map((i) => ({ slug: i.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const ind = getIndustry(params.slug);
  if (!ind) return {};
  const title = `${ind.name} - Loyalty, Rewards & Payout Solutions`;
  const description = `${ind.intro.slice(0, 150)}`;
  return {
    title,
    description,
    alternates: { canonical: `/solutions/${ind.slug}` },
    openGraph: { title, description, url: `/solutions/${ind.slug}` },
  };
}

export default function IndustryPage({ params }: { params: { slug: string } }) {
  const ind = getIndustry(params.slug);
  if (!ind) notFound();
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Solutions", item: "https://budgetree.in/solutions" },
      { "@type": "ListItem", position: 2, name: ind.name, item: `https://budgetree.in/solutions/${ind.slug}` },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <IndustryView slug={ind.slug} />
    </>
  );
}
