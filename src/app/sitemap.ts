import { ALL_RELEASES } from "@/data/news";
import type { MetadataRoute } from "next";
import { INDUSTRIES_FULL } from "@/data/industries";
import { CATEGORIES } from "@/data/portfolio";
import { POSTS } from "@/data/blog";
import { SERVICES } from "@/data/services";
import { LOYALTY_GROUPS, LOYALTY_PAGES, loyaltyHref } from "@/data/loyaltySolutions";

const BASE = "https://budgetree.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number, freq: "weekly" | "monthly" | "yearly" = "monthly") => ({
    url: `${BASE}${path}`,
    lastModified: now,
    changeFrequency: freq,
    priority,
  });

  return [
    page("/", 1, "weekly"),
    page("/platform", 0.9, "weekly"),
    page("/loyalty", 0.9),
    ...LOYALTY_GROUPS.map((group) => page(loyaltyHref(group.id), 0.8)),
    ...LOYALTY_PAGES.map((item) => page(loyaltyHref(item.slug), 0.7)),
    ...CATEGORIES.map((c) => page(`/platform/${c.slug}`, 0.9)),
    ...INDUSTRIES_FULL.map((i) => page(`/solutions/${i.slug}`, 0.8)),
    ...CATEGORIES.flatMap((c) => c.offerings.map((o) => page(`/platform/${c.slug}/${o.slug}`, 0.8))),
    ...SERVICES.map((s) => page(`/${s.slug}`, 0.8)),
    page("/solutions", 0.8),
    page("/about", 0.7),
    page("/contact", 0.7),
    page("/demo", 0.8),
    page("/blog", 0.8, "weekly"),
    ...POSTS.map((p) => page(`/blog/${p.slug}`, 0.6)),
    page("/news-page", 0.5),
    ...ALL_RELEASES.map((r) => page(`/news-page/${r.slug}`, 0.5)),
    page("/developers/docs", 0.6),
    page("/developers/api-reference", 0.6),
    page("/developers/integration", 0.5),
    page("/privacypolicy", 0.2, "yearly"),
    page("/termsconditions", 0.2, "yearly"),
    page("/refundpolicy", 0.2, "yearly"),
    page("/disclaimer", 0.2, "yearly"),
  ];
}
