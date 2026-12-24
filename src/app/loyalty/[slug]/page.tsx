import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLoyaltyGroup, getLoyaltyPage, LOYALTY_GROUPS, LOYALTY_PAGES } from "@/data/loyaltySolutions";
import { LoyaltyDetail, LoyaltyIndex } from "@/components/LoyaltySolutionsView";

export const dynamicParams = false;

export function generateStaticParams() {
  return [...LOYALTY_GROUPS.map((g) => ({ slug: g.id })), ...LOYALTY_PAGES.map((p) => ({ slug: p.slug }))];
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const page = getLoyaltyPage(params.slug);
  const group = getLoyaltyGroup(params.slug);
  const name = page?.name ?? group?.name;
  const description = page?.description ?? group?.description;
  if (!name) return {};
  const url = "/loyalty/" + params.slug;
  return { title: name, description, alternates: { canonical: url }, openGraph: { title: name + " | Budgetree", description, url } };
}

export default function Page({ params }: { params: { slug: string } }) {
  const page = getLoyaltyPage(params.slug);
  if (page) return <LoyaltyDetail page={page} />;
  const group = getLoyaltyGroup(params.slug);
  if (group) return <LoyaltyIndex group={group.id} />;
  notFound();
}
