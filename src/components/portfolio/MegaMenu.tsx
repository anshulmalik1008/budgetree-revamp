"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Banknote,
  Bike,
  BookOpen,
  Braces,
  Building2,
  CalendarCheck,
  Code2,
  FileText,
  Fingerprint,
  Gift,
  Landmark,
  Newspaper,
  Package,
  PhoneCall,
  Plane,
  QrCode,
  Receipt,
  Rocket,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Store,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";
import { CATEGORIES, offeringHref } from "@/data/portfolio";
import { EASE, cn } from "../ui";
import { col } from "../shared";

export type MenuKey = "products" | "solutions" | "developers" | "company";

/* Hubble-style menu building blocks:
   a small grey section label, a two-column grid of rows (icon tile + title
   [+ one-line description]), thin dividers, and an "All ... ->" footer row. */

type Row = { icon: LucideIcon; label: string; desc?: string; href: string; tag?: string; external?: boolean };

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="px-3 pb-2 text-xs font-medium text-fg/45">{children}</p>;
}

function RowGrid({
  rows,
  onNavigate,
  tone = "acc",
  onHover,
  active,
}: {
  rows: Row[];
  onNavigate: () => void;
  tone?: string;
  onHover?: (href: string) => void;
  active?: string;
}) {
  return (
    <div className="grid grid-cols-2 gap-x-2 gap-y-0.5">
      {rows.map((r, i) => (
        <motion.a
          key={r.label + r.href}
          href={r.href}
          onClick={onNavigate}
          onMouseEnter={() => onHover?.(r.href)}
          onFocus={() => onHover?.(r.href)}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.025, duration: 0.25 }}
          className={cn(
            "group flex items-center gap-3 rounded-xl px-3 py-2.5 transition hover:bg-line/[0.06]",
            active === r.href && "bg-line/[0.06]"
          )}
        >
          <span
            className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] border border-line/10 bg-sunken/60 text-fg/70 transition group-hover:border-transparent"
            style={{ ["--tw-shadow-color" as string]: col(tone, 0.3) }}
          >
            <r.icon className="h-[18px] w-[18px] transition group-hover:scale-110" style={{ color: undefined }} />
          </span>
          <span className="min-w-0">
            <span className="flex items-center gap-1.5 text-[15px] font-semibold leading-tight text-fg">
              <span className="truncate">{r.label}</span>
              {r.tag && <span className="shrink-0 rounded-md bg-volt px-1.5 py-px text-[9px] font-bold uppercase text-coal">{r.tag}</span>}
              {r.external && <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-fg/50" />}
            </span>
            {r.desc && <span className="mt-0.5 block truncate text-[13px] leading-snug text-fg/50">{r.desc}</span>}
          </span>
        </motion.a>
      ))}
    </div>
  );
}

function FooterRow({ icon: Icon, label, href, onNavigate }: { icon: LucideIcon; label: string; href: string; onNavigate: () => void }) {
  return (
    <a
      href={href}
      onClick={onNavigate}
      className="group flex items-center gap-3 rounded-xl px-3 py-2.5 transition hover:bg-line/[0.06]"
    >
      <span className="grid h-9 w-9 place-items-center rounded-[10px] border border-line/10 bg-sunken/60 text-fg/70">
        <Icon className="h-[18px] w-[18px]" />
      </span>
      <span className="flex-1 text-[15px] font-medium text-fg/75 group-hover:text-fg">{label}</span>
      <ArrowRight className="h-4 w-4 text-fg/50 transition-transform group-hover:translate-x-1 group-hover:text-fg" />
    </a>
  );
}

const Divider = () => <div className="mx-3 my-3 h-px bg-line/10" />;

function Panel({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-3xl border border-line/10 bg-raise shadow-card", className)}>
      {children}
    </div>
  );
}

/* ---------------- Products: Juspay-style 3 columns ----------------
   left  = product lines (rail)
   middle = Hubble-style Use cases + Products for the hovered line
   right = live preview of the hovered product (title, line, 3 points, visual) */

function Preview({ catSlug, slug, onNavigate }: { catSlug: string; slug: string; onNavigate: () => void }) {
  const cat = CATEGORIES.find((c) => c.slug === catSlug)!;
  const o = cat.offerings.find((x) => x.slug === slug) ?? cat.offerings[0];
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={cat.slug + o.slug}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.25, ease: EASE }}
        className="flex h-full flex-col"
      >
        {/* mini visual */}
        <div
          className="relative h-36 overflow-hidden rounded-2xl border border-line/10"
          style={{ background: `linear-gradient(135deg, ${col(cat.tone, 0.22)}, ${col(cat.tone, 0.04)})` }}
        >
          <div className="absolute inset-0 dot-grid opacity-40" />
          {/* centred with a flex wrapper - framer's transform would override translate classes */}
          <div className="absolute inset-0 grid place-items-center">
            {[0, 1, 2].map((k) => (
              <motion.span
                key={k}
                className="absolute rounded-full border"
                style={{ borderColor: col(cat.tone, 0.35), width: 70 + k * 46, height: 70 + k * 46 }}
                animate={{ scale: [1, 1.08, 1], opacity: [0.7, 0.3, 0.7] }}
                transition={{ duration: 3, delay: k * 0.4, repeat: Infinity }}
              />
            ))}
            <motion.span
              className="relative grid h-16 w-16 place-items-center rounded-2xl bg-raise shadow-card"
              style={{ color: col(cat.tone) }}
              initial={{ scale: 0.6, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 16 }}
            >
              <o.icon className="h-7 w-7" />
            </motion.span>
          </div>
          {o.poweredBy && o.poweredBy !== o.name && (
            <span className="absolute bottom-2 left-2 rounded-full bg-raise/90 px-2 py-0.5 text-[10px] font-semibold text-fg/70">
              {o.poweredBy}
            </span>
          )}
        </div>

        <p className="mt-5 text-xl font-bold leading-tight text-fg">{o.name}</p>
        <p className="mt-2 text-sm font-medium leading-snug text-fg/75">{o.headline}</p>
        <ul className="mt-4 space-y-2">
          {o.features.slice(0, 3).map((f, i) => (
            <motion.li
              key={f.title}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.08 + i * 0.06 }}
              className="flex gap-2 text-[13px] leading-snug text-fg/65"
            >
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: col(cat.tone) }} />
              {f.title}
            </motion.li>
          ))}
        </ul>
        <a
          href={offeringHref(cat.slug, o.slug)}
          onClick={onNavigate}
          className="group mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-bold"
          style={{ color: col(cat.tone) }}
        >
          Explore {o.name} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </a>
      </motion.div>
    </AnimatePresence>
  );
}

function ProductsPanel({ onNavigate }: { onNavigate: () => void }) {
  const [hover, setHover] = useState(0);
  const cat = CATEGORIES[hover];
  const [focus, setFocus] = useState<string>(cat.offerings[0].slug);

  const pickCat = (i: number) => {
    setHover(i);
    setFocus(CATEGORIES[i].offerings[0].slug);
  };
  // hovering a use case or product updates the preview
  const onRowHover = (href: string) => {
    const slug = href.split("/").pop();
    if (slug && cat.offerings.some((o) => o.slug === slug)) setFocus(slug);
  };
  const activeHref = offeringHref(cat.slug, focus);

  return (
    <Panel className="grid w-[min(1220px,96vw)] grid-cols-[230px_1fr_300px]">
      {/* left rail */}
      <div className="border-r border-line/10 bg-sunken/30 p-2.5">
        <SectionLabel>Product lines</SectionLabel>
        {CATEGORIES.map((c, i) => (
          <a
            key={c.slug}
            href={`/platform/${c.slug}`}
            onMouseEnter={() => pickCat(i)}
            onFocus={() => pickCat(i)}
            onClick={onNavigate}
            className={cn(
              "relative flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold transition",
              i === hover ? "text-fg" : "text-fg/60 hover:text-fg"
            )}
          >
            {i === hover && (
              <motion.span
                layoutId="mega-hl"
                className="absolute inset-0 rounded-xl bg-raise shadow-sm ring-1 ring-line/10"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
            <span className="relative grid h-8 w-8 place-items-center rounded-lg" style={{ background: col(c.tone, 0.15), color: col(c.tone) }}>
              <c.icon className="h-4 w-4" />
            </span>
            <span className="relative flex-1 leading-tight">{c.name}</span>
            {i === hover && <ArrowRight className="relative h-3.5 w-3.5 text-fg/50" />}
          </a>
        ))}
      </div>

      {/* middle: use cases + products */}
      <div className="max-h-[min(660px,80vh)] overflow-y-auto p-3">
        <AnimatePresence mode="wait">
          <motion.div
            key={cat.slug}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -6 }}
            transition={{ duration: 0.2, ease: EASE }}
          >
            <SectionLabel>Use cases</SectionLabel>
            <RowGrid
              onNavigate={onNavigate}
              onHover={onRowHover}
              tone={cat.tone}
              rows={cat.useCases.map((u) => ({ icon: u.icon, label: u.title, href: offeringHref(cat.slug, u.to) }))}
            />
            <Divider />
            <SectionLabel>Products</SectionLabel>
            <RowGrid
              onNavigate={onNavigate}
              onHover={onRowHover}
              active={activeHref}
              tone={cat.tone}
              rows={cat.offerings.map((o) => ({
                icon: o.icon,
                label: o.name,
                desc: o.short,
                href: offeringHref(cat.slug, o.slug),
                tag: o.tag === "New" ? "New" : undefined,
              }))}
            />
            <Divider />
            <FooterRow icon={cat.icon} label={`All ${cat.name.toLowerCase()}`} href={`/platform/${cat.slug}`} onNavigate={onNavigate} />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* right: preview */}
      <div className="border-l border-line/10 bg-sunken/20 p-5">
        <Preview catSlug={cat.slug} slug={focus} onNavigate={onNavigate} />
      </div>
    </Panel>
  );
}

/* ---------------- Solutions: by industry ---------------- */

const INDUSTRY_ROWS: Row[] = [
  { icon: Landmark, label: "Banks & NBFCs", href: "/solutions" },
  { icon: Smartphone, label: "Fintech & UPI apps", href: "/solutions" },
  { icon: Package, label: "FMCG & FMCD", href: "/solutions" },
  { icon: Building2, label: "Building materials & paints", href: "/solutions" },
  { icon: Bike, label: "Auto & mobility", href: "/solutions" },
  { icon: Sparkles, label: "Agri & cattle feed", href: "/solutions" },
  { icon: Store, label: "Retail & D2C", href: "/solutions" },
  { icon: Users, label: "Enterprises & HR", href: "/solutions" },
];

const SOLUTION_PRODUCTS: Row[] = [
  { icon: ShoppingBag, label: "Reward Store SDK", desc: "A full store inside your app", href: offeringHref("rewards", "reward-store") },
  { icon: Gift, label: "Gift Card API", desc: "500+ brands via one API", href: offeringHref("apis", "gift-card-api") },
  { icon: Workflow, label: "Loyalty portal", desc: "Channel loyalty on VyapaarX", href: offeringHref("loyalty", "channel-loyalty") },
  { icon: QrCode, label: "QR campaigns", desc: "Scan, earn, cash in bank", href: offeringHref("rewards", "qr-cashtoken") },
  { icon: Banknote, label: "Payouts", desc: "From your own current account", href: offeringHref("payments", "payouts") },
  { icon: Rocket, label: "Your own fintech app", desc: "Built by our in-house team", href: offeringHref("development", "fintech-app") },
];

function SolutionsPanel({ onNavigate }: { onNavigate: () => void }) {
  return (
    <Panel className="w-[min(740px,95vw)] p-3">
      <SectionLabel>Use cases by industry</SectionLabel>
      <RowGrid rows={INDUSTRY_ROWS} onNavigate={onNavigate} />
      <Divider />
      <SectionLabel>Products</SectionLabel>
      <RowGrid rows={SOLUTION_PRODUCTS} onNavigate={onNavigate} />
      <Divider />
      <FooterRow icon={Building2} label="All industry solutions" href="/solutions" onNavigate={onNavigate} />
    </Panel>
  );
}

/* ---------------- Developers ---------------- */

function DevelopersPanel({ onNavigate }: { onNavigate: () => void }) {
  return (
    <Panel className="w-[min(740px,95vw)] p-3">
      <SectionLabel>Get started</SectionLabel>
      <RowGrid
        onNavigate={onNavigate}
        rows={[
          { icon: Rocket, label: "Get sandbox access", href: "/demo" },
          { icon: BookOpen, label: "Read the docs", href: "/developers/docs" },
          { icon: FileText, label: "API reference", href: "/developers/api-reference" },
          { icon: Workflow, label: "Integration guide", href: "/developers/integration" },
        ]}
      />
      <Divider />
      <SectionLabel>APIs & SDKs</SectionLabel>
      <RowGrid
        onNavigate={onNavigate}
        rows={[
          { icon: Code2, label: "Gift card API", href: offeringHref("apis", "gift-card-api") },
          { icon: Smartphone, label: "Reward store SDK", href: offeringHref("rewards", "reward-store") },
          { icon: Banknote, label: "Payout API", href: offeringHref("payments", "payouts") },
          { icon: Fingerprint, label: "Verification APIs", href: offeringHref("apis", "verification-apis") },
          { icon: Plane, label: "Travel API", href: offeringHref("apis", "travel-api") },
          { icon: Receipt, label: "Bill payment & recharge API", href: offeringHref("apis", "bbps-api") },
        ]}
      />
      <Divider />
      <FooterRow icon={Braces} label="Integrate with Budgetree" href="/platform/apis" onNavigate={onNavigate} />
    </Panel>
  );
}

/* ---------------- Company ---------------- */

function CompanyPanel({ onNavigate }: { onNavigate: () => void }) {
  return (
    <Panel className="w-[min(560px,95vw)] p-3">
      <SectionLabel>Company</SectionLabel>
      <RowGrid
        onNavigate={onNavigate}
        rows={[
          { icon: Users, label: "About us", desc: "Building since 2019", href: "/about" },
          { icon: BookOpen, label: "Blog", desc: "Loyalty & payments insights", href: "/blog" },
          { icon: Newspaper, label: "Newsroom", desc: "Launches & announcements", href: "/news-page" },
          { icon: PhoneCall, label: "Contact", desc: "Talk to our team", href: "/contact" },
        ]}
      />
      <Divider />
      <FooterRow icon={CalendarCheck} label="Book a demo" href="/demo" onNavigate={onNavigate} />
    </Panel>
  );
}

export function MenuPanel({ which, onNavigate }: { which: MenuKey; onNavigate: () => void }) {
  if (which === "products") return <ProductsPanel onNavigate={onNavigate} />;
  if (which === "solutions") return <SolutionsPanel onNavigate={onNavigate} />;
  if (which === "developers") return <DevelopersPanel onNavigate={onNavigate} />;
  return <CompanyPanel onNavigate={onNavigate} />;
}
