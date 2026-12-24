import { BadgeCheck, Landmark, Mail, MapPin, Phone, Plus, ShieldCheck } from "lucide-react";
import Logo from "./Logo";
import { LOYALTY_GROUPS, LOYALTY_PAGES, loyaltyHref } from "@/data/loyaltySolutions";
import NewsletterForm from "./NewsletterForm";
import { CATEGORIES, offeringHref } from "@/data/portfolio";
import { PROGRAM_TYPES } from "@/data/portfolioDetails";

type Col = { head: string; links: Array<{ label: string; href: string }> };

/* Compact, professional footer: category-level product links (each category
   page lists every product), the most-used products, services, developers
   and company. Columns collapse into accordions on phones. */
const POPULAR = ["qr-cashtoken", "reward-store", "loyaltyx", "payouts", "gift-card-api", "travel-api", "supergift", "hrms"];

const COLS: Col[] = [
  {
    head: "Products",
    links: CATEGORIES.map((c) => ({ label: c.name, href: `/platform/${c.slug}` })),
  },
  {
    head: "Popular",
    links: POPULAR.flatMap((slug) => {
      const c = CATEGORIES.find((x) => x.offerings.some((o) => o.slug === slug));
      const o = c?.offerings.find((x) => x.slug === slug);
      return c && o ? [{ label: o.name, href: offeringHref(c.slug, o.slug) }] : [];
    }),
  },
  {
    head: "Services",
    links: [
      { label: "SuperGift Card", href: "/supergift" },
      { label: "Corporate Gifts", href: "/corporate-gifts" },
      { label: "Digital QR", href: "/digital-qr" },
      { label: "Gift Card API", href: "/gift-card-api" },
      { label: "Digital Marketing", href: "/digital-marketing" },
      { label: "Software Services", href: "/software-services" },
    ],
  },
  {
    head: "Developers",
    links: [
      { label: "Documentation", href: "/developers/docs" },
      { label: "API Reference", href: "/developers/api-reference" },
      { label: "Integration Guide", href: "/developers/integration" },
      { label: "Payout API", href: "/platform/payments/payouts" },
      { label: "All APIs", href: "/platform/apis" },
    ],
  },
  {
    head: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Industry Solutions", href: "/solutions" },
      { label: "Blog", href: "/blog" },
      { label: "Newsroom", href: "/news-page" },
      { label: "Contact", href: "/contact" },
      { label: "Book a demo", href: "/demo" },
    ],
  },
];

const PROGRAM_LABELS: Record<string, string> = {
  "Channel Loyalty": "Channel Loyalty Program",
  "Shared Loyalty": "Shared Loyalty Programs",
  "Dealer Education": "Dealer Education programs",
  "Dealer Loyalty": "Dealer loyalty Programs",
  "Dealer Incentives": "Dealer Incentives Program",
  "Earn & Burn": "Earn & Burn Programs",
  "Festive Rewards": "Festive Rewards Program",
  "Gamified Rewards": "Gamified Rewards Program",
  "In-store Sales Training": "Instore sales Training",
  "In-store Promotions": "Instore Promote Management",
  "Influencer Loyalty": "Influencer Loyalty Programs",
  "Product Launch": "Product Launch Programs",
  "Product Sampling": "Product Sampling Programs",
  "Partner Training": "Partner Training Programs",
  "Paid Loyalty": "Paid Loyalty Programs",
  "Partner Payout": "Partner Payout programs",
  "Perks Rewards": "Perks Rewards Program",
  "Retailer Loyalty": "Retailer Loyalty Programs",
  "Referral Rewards": "Referral rewards Program",
  "Sales Incentives": "Sales Incentives Program",
  "Scratch Card Campaigns": "Scratch Card Campaign",
};

const LEGAL = [
  { label: "Privacy Policy", href: "/privacypolicy" },
  { label: "Terms & Conditions", href: "/termsconditions" },
  { label: "Refund Policy", href: "/refundpolicy" },
  { label: "Disclaimer", href: "/disclaimer" },
];

function LinkList({ c }: { c: Col }) {
  return (
    <ul className="space-y-2.5">
      {c.links.map((l) => (
        <li key={l.label}>
          <a href={l.href} className="group inline-flex text-sm leading-relaxed text-fg/65 transition hover:text-fg">
            <span className="bg-gradient-to-r from-electric to-acc bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-300 group-hover:bg-[length:100%_1px]">
              {l.label}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function Column({ c }: { c: Col }) {
  return (
    <>
      {/* phones: accordion */}
      <details className="group border-b border-line/10 py-3 md:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between text-xs font-bold uppercase tracking-[0.16em] text-fg/60 [&::-webkit-details-marker]:hidden">
          {c.head}
          <Plus className="h-4 w-4 transition-transform duration-300 group-open:rotate-45" />
        </summary>
        <div className="pb-1 pt-4">
          <LinkList c={c} />
        </div>
      </details>
      {/* tablets and up: open column */}
      <div className="hidden min-w-0 md:block">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-fg/65">{c.head}</p>
        <LinkList c={c} />
      </div>
    </>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-raise">
      {/* signature gradient hairline */}
      <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgb(var(--c-electric)/0.7),rgb(var(--c-cyan)/0.7),rgb(var(--c-acc)/0.7),transparent)]" />
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[900px] -translate-x-1/2 rounded-full opacity-70" style={{ background: "radial-gradient(circle, rgb(var(--c-electric) / 0.18), transparent 70%)" }} />
      <div className="relative mx-auto max-w-7xl px-4 pb-8 pt-14 sm:px-6 sm:pt-16">
        {/* Top: brand + newsletter */}
        <div className="grid gap-10 border-b border-line/10 pb-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <a href="/" aria-label="Budgetree home">
              <Logo />
            </a>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-fg/60">
              Loyalty, rewards, payouts, APIs and business software for Indian enterprises - built by one team since 2019.
            </p>
            <div className="mt-6 space-y-2 text-sm text-fg/65">
              <a href="mailto:sales@budgetree.in" className="flex items-center gap-2 hover:text-acc">
                <Mail className="h-4 w-4 text-acc" /> sales@budgetree.in
              </a>
              <a href="tel:+919193911100" className="flex items-center gap-2 hover:text-acc">
                <Phone className="h-4 w-4 text-acc" /> +91 91939 11100
              </a>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-acc" /> Greater Noida West, Uttar Pradesh, India
              </p>
            </div>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-fg/65">Get growth tactics monthly</p>
            <NewsletterForm />
            <div className="mt-6 flex flex-wrap gap-2">
              {[
                { icon: ShieldCheck, t: "ISO/IEC 27001:2022" },
                { icon: Landmark, t: "FACE member" },
                { icon: BadgeCheck, t: "DPIIT recognised" },
              ].map((b) => (
                <span key={b.t} className="inline-flex items-center gap-1.5 rounded-full border border-line/15 px-3 py-1.5 text-[11px] font-semibold text-fg/70">
                  <b.icon className="h-3.5 w-3.5 text-jade" /> {b.t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Link columns */}
        <div className="py-6 md:grid md:grid-cols-5 md:gap-x-8 md:py-12">
          {COLS.map((c) => (
            <Column key={c.head} c={c} />
          ))}
        </div>

        <nav aria-label="Loyalty and promotions solutions" className="border-t border-line/10 py-8 sm:py-10">
          <h2 className="mb-6 font-display text-lg font-semibold text-fg">
            <a href="/loyalty" className="hover:text-acc">Loyalty &amp; Promotions Solutions</a>
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {LOYALTY_GROUPS.map((group) => (
              <div key={group.id}>
                <h3 className="mb-3 text-sm font-bold text-fg">
                  <a href={loyaltyHref(group.id)} className="hover:text-acc hover:underline">{group.name}</a>
                </h3>
                <LinkList c={{ head: group.name, links: LOYALTY_PAGES.filter((page) => page.group === group.id).map((page) => ({ label: page.name, href: loyaltyHref(page.slug) })) }} />
              </div>
            ))}
          </div>
        </nav>

        {/* Service programs, sourced from the shared loyalty program catalogue. */}
        <nav aria-label="Services Programs" className="border-t border-line/10 py-8 sm:py-10">
          <h2 className="mb-4 font-display text-base font-semibold text-fg">Services Programs</h2>
          <ul className="flex flex-wrap gap-x-5 gap-y-3">
            {PROGRAM_TYPES.map((program) => (
              <li key={program} className="max-w-full">
                <a href="/platform/loyalty" className="text-sm leading-relaxed text-fg/75 transition hover:text-acc hover:underline focus-visible:underline">
                  {PROGRAM_LABELS[program] ?? program}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-line/10 pt-6 text-xs text-fg/65 md:flex-row">
          <p>© {new Date().getFullYear()} Budgetree Technology Pvt. Ltd. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {LEGAL.map((l) => (
              <a key={l.label} href={l.href} className="transition hover:text-acc">
                {l.label}
              </a>
            ))}
          </div>
          <p className="flex items-center gap-2">
            Made in India <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-volt" />
          </p>
        </div>
      </div>
    </footer>
  );
}
