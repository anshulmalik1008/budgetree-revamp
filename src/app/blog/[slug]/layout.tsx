import type { Metadata } from "next";
import { POSTS, getPost } from "@/data/blog";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getPost(params.slug);
  if (!p) return {};
  const url = `/blog/${p.slug}`;
  return {
    title: p.title,
    description: p.excerpt,
    alternates: { canonical: url },
    openGraph: { type: "article", title: p.title, description: p.excerpt, url, images: p.image ? [{ url: p.image }] : undefined },
  };
}

export default function Layout({ children, params }: { children: React.ReactNode; params: { slug: string } }) {
  const p = getPost(params.slug);
  const ld = p && {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.excerpt,
    image: p.image ? `https://budgetree.in${p.image}` : undefined,
    datePublished: new Date(p.date).toString() === "Invalid Date" ? undefined : new Date(p.date).toISOString(),
    author: { "@type": "Organization", name: "Budgetree" },
    publisher: { "@type": "Organization", name: "Budgetree", logo: { "@type": "ImageObject", url: "https://budgetree.in/images/budgetree-logo.png" } },
    mainEntityOfPage: `https://budgetree.in/blog/${p.slug}`,
  };
  return (
    <>
      {ld && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />}
      {children}
    </>
  );
}
