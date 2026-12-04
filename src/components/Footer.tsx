import { BadgeCheck, Landmark, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import Logo from "./Logo";
import NewsletterForm from "./NewsletterForm";
import { CATEGORIES, offeringHref } from "@/data/portfolio";

type Col = { head: string; href?: string; links: Array<{ label: string; href: string }> };

/* Product columns come straight from the portfolio so the footer never drifts */
const PRODUCT_COLS: Col[] = CATEGORIES.map((c) => ({
  head: c.name,
  href: `/platform/${c.slug}`,
  links: c.offerings.map((o) => ({ label: o.name, href: offeringHref(c.slug, o.slug) })),
}));

const MORE_COLS: Col[] = [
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
    head: "Management Suite",
    links: [
      { label: "Warehouse Management", href: "/products/suite/warehouse-management" },
      { label: "Sales Force Automation", href: "/products/suite/sales-force-automation" },
      { label: "Product Information", href: "/products/suite/product-information-management" },
      { label: "Target Management", href: "/products/suite/target-management" },
      { label: "Scheme & Offers", href: "/products/suite/scheme-and-offers" },
      { label: "Pricing Management", href: "/products/suite/pricing-management" },
      { label: "Incentive Management", href: "/products/suite/incentive-management" },
    ],
  },
  {
    head: "Developers",
    links: [
      { label: "Documentation", href: "/developers/docs" },
      { label: "API Reference", href: "/developers/api-reference" },
      { label: "Integration Guide", href: "/developers/integration" },
      { label: "Current Account", href: "/neo-plus/current-account" },
      { label: "Payout Links", href: "/neo-plus/payout-links" },
    ],
  },
  {
    head: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Industry Solutions", href: "/solutions" },
      { label: "Blog", href: "/blog" },
      { label: "Newsroom", href: "/news-page" },
      { label: "Pricing", href: "/pricing" },
      { label: "Contact", href: "/contact" },
      { label: "Book a demo", href: "/demo" },
    ],
  },
];

const LEGAL = [
  { label: "Privacy Policy", href: "/privacypolicy" },
  { label: "Terms & Conditions", href: "/termsconditions" },
  { label: "Refund Policy", href: "/refundpolicy" },
  { label: "Disclaimer", href: "/disclaimer" },
];

function Column({ c }: { c: Col }) {
  return (
    <div className="min-w-0">
      {c.href ? (
        <a href={c.href} className="text-xs font-bold uppercase tracking-[0.16em] text-fg/45 transition hover:text-acc">
          {c.head}
        </a>
      ) : (
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-fg/45">{c.head}</p>
      )}
      <ul className="mt-4 space-y-2.5">
        {c.links.map((l) => (
          <li key={l.label}>
            <a href={l.href} className="group inline-flex text-sm leading-relaxed text-fg/65 transition hover:text-acc">
              <span className="bg-gradient-to-r from-acc to-acc bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-300 group-hover:bg-[length:100%_1px]">
                {l.label}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-raise">
      {/* signature gradient hairline */}
      <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgb(var(--c-electric)/0.7),rgb(var(--c-cyan)/0.7),rgb(var(--c-acc)/0.7),transparent)]" />
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[900px] -translate-x-1/2 rounded-full opacity-70" style={{ background: "radial-gradient(circle, rgb(var(--c-electric) / 0.18), transparent 70%)" }} />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6">
        {/* Top: brand + newsletter */}
        <div className="grid gap-10 border-b border-line/10 pb-12 lg:grid-cols-[1.2fr_1fr]">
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
                <MapPin className="h-4 w-4 text-acc" /> Greater Noida, Uttar Pradesh, India
              </p>
            </div>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-fg/45">Get growth tactics monthly</p>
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

        {/* Products */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 sm:grid-cols-3 lg:grid-cols-4">
          {PRODUCT_COLS.map((c) => (
            <Column key={c.head} c={c} />
          ))}
        </div>

        {/* More */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-t border-line/10 py-12 sm:grid-cols-4">
          {MORE_COLS.map((c) => (
            <Column key={c.head} c={c} />
          ))}
        </div>

        {/* oversized wordmark */}
        <div aria-hidden className="pointer-events-none select-none overflow-hidden border-t border-line/10 pt-8">
          <p className="bt-grad-text text-center font-display text-[17vw] font-bold leading-[0.9] tracking-[-0.05em] opacity-25 xl:text-[215px]">
            budgetree
          </p>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-line/10 pt-6 text-xs text-fg/45 md:flex-row">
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
