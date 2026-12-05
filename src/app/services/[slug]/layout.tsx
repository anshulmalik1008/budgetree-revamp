import type { Metadata } from "next";
import { SERVICES, getService } from "@/data/services";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

/* Served at the old budgetree.in short URL (e.g. /supergift) via a rewrite,
   so the canonical points there. */
const TITLES: Record<string, string> = {
  supergift: "SuperGift: One gift, many brands",
  "corporate-gifts": "Corporate Gifts & Gift Cards for Employees, Partners and Clients",
  "digital-qr": "Digital QR Cashback - Instant UPI Rewards on Your Products",
  "gift-card-api": "Gift Card API - 500+ Brands, One Secure API",
  "digital-marketing": "Digital Marketing Services - SEO, Ads, Social and Content",
  "software-services": "Software Services - APIs, Apps, Cloud and Integrations",
};

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const s = getService(params.slug);
  if (!s) return {};
  const title = TITLES[s.slug] || s.name;
  return {
    title,
    description: s.desc,
    alternates: { canonical: `/${s.slug}` },
    openGraph: { title: `${title} | Budgetree`, description: s.desc, url: `/${s.slug}` },
  };
}

export default function Layout({ children, params }: { children: React.ReactNode; params: { slug: string } }) {
  const s = getService(params.slug);
  const ld = s && {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      {ld && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />}
      {children}
    </>
  );
}
