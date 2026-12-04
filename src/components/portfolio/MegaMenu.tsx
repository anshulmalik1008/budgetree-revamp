"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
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
import { useRef, useState } from "react";
import { CATEGORIES, offeringHref } from "@/data/portfolio";
import { EASE, cn } from "../ui";
import { col } from "../shared";
import Scene3D from "./Scene3D";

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
              <span className={r.desc ? "truncate" : "leading-snug"}>{r.label}</span>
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
    <div className={cn("overflow-hidden rounded-[1.75rem] border border-line/10 bg-raise shadow-[0_40px_90px_-30px_rgba(0,0,0,0.5)]", className)}>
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
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.28, ease: EASE }}
        className="flex h-full flex-col"
      >
        {/* top half: 3D animation */}
        <div className="relative min-h-[210px] flex-1 overflow-hidden rounded-2xl border border-line/10 bg-[#F7F6F1]">
          <Scene3D slug={o.slug} tone={cat.tone} />
          {o.poweredBy && o.poweredBy !== o.name && (
            <span className="absolute bottom-2.5 left-2.5 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold text-[#0B0F0E]/70 shadow-sm">
              Powered by {o.poweredBy}
            </span>
          )}
          {o.tag && (
            <span className="absolute right-2.5 top-2.5 rounded-full bg-volt px-2.5 py-1 text-[10px] font-bold uppercase text-coal">{o.tag}</span>
          )}
        </div>

        {/* bottom half: what it does */}
        <div className="flex flex-1 flex-col pt-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em]" style={{ color: col(cat.tone) }}>
            {cat.name}
          </p>
          <p className="mt-1 text-xl font-bold leading-tight text-fg">{o.name}</p>
          <p className="mt-1.5 text-[13px] leading-snug text-fg/65">{o.headline}</p>
          <ul className="mt-3 space-y-2">
            {o.features.slice(0, 4).map((f, i) => (
              <motion.li
                key={f.title}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + i * 0.06 }}
                className="flex gap-2.5"
              >
                <span className="mt-[3px] grid h-4 w-4 shrink-0 place-items-center rounded-full" style={{ background: col(cat.tone, 0.18), color: col(cat.tone) }}>
                  <Check className="h-2.5 w-2.5" strokeWidth={3} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[13px] font-semibold leading-tight text-fg">{f.title}</span>
                  <span className="block text-[12px] leading-snug text-fg/55">{f.desc}</span>
                </span>
              </motion.li>
            ))}
          </ul>
          <div className="mt-auto flex items-center gap-2 pt-4">
            <a
              href={offeringHref(cat.slug, o.slug)}
              onClick={onNavigate}
              className="group inline-flex items-center gap-1.5 rounded-full bg-volt px-4 py-2 text-xs font-bold text-coal transition hover:bg-coal hover:text-paper"
            >
              Explore {o.name} <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a href="/demo" onClick={onNavigate} className="rounded-full border border-line/15 px-4 py-2 text-xs font-semibold text-fg/75 transition hover:border-line/30 hover:text-fg">
              Book demo
            </a>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

function ProductsPanel({ onNavigate }: { onNavigate: () => void }) {
  const [hover, setHover] = useState(0);
  const cat = CATEGORIES[hover];
  // preview opens only while a product / use case (or the preview itself) is hovered
  const [focus, setFocus] = useState<string | null>(null);
  const hideTimer = useRef<number | null>(null);
  const keep = () => {
    if (hideTimer.current) window.clearTimeout(hideTimer.current);
    hideTimer.current = null;
  };
  const hideSoon = () => {
    keep();
    hideTimer.current = window.setTimeout(() => setFocus(null), 260);
  };

  const pickCat = (i: number) => {
    setHover(i);
    keep();
    setFocus(null);
  };
  const onRowHover = (href: string) => {
    const slug = href.split("/").pop();
    if (slug && cat.offerings.some((o) => o.slug === slug)) {
      keep();
      setFocus(slug);
    }
  };
  const open = focus !== null;

  return (
    <Panel className="flex">
      {/* left rail, grouped like Juspay's "For merchants" */}
      <div className="w-[230px] shrink-0 border-r border-line/10 bg-sunken/30 p-2.5">
        {CATEGORIES.map((c, i) => (
          <div key={c.slug}>
            {(i === 0 || CATEGORIES[i - 1].group !== c.group) && (
              <p className={cn("px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-fg/40", i > 0 && "mt-3")}>{c.group}</p>
            )}
            <a
              href={`/platform/${c.slug}`}
              onMouseEnter={() => pickCat(i)}
              onFocus={() => pickCat(i)}
              onClick={onNavigate}
              className={cn(
                "relative flex items-center gap-3 rounded-xl px-3 py-1.5 text-sm font-semibold transition",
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
              <span className="relative grid h-7 w-7 place-items-center rounded-lg" style={{ background: col(c.tone, 0.15), color: col(c.tone) }}>
                <c.icon className="h-3.5 w-3.5" />
              </span>
              <span className="relative flex-1 whitespace-nowrap leading-tight">{c.name}</span>
              {i === hover && <ArrowRight className="relative h-3.5 w-3.5 text-fg/50" />}
            </a>
          </div>
        ))}
      </div>

      {/* middle: use cases + products; narrows a little when the preview opens */}
      <motion.div
        className="max-h-[min(680px,80vh)] shrink-0 overflow-y-auto p-3"
        initial={false}
        animate={{ width: open ? 600 : 700 }}
        transition={{ duration: 0.45, ease: EASE }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={cat.slug}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -6 }}
            transition={{ duration: 0.2, ease: EASE }}
          >
            <div onMouseLeave={hideSoon}>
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
                active={focus ? offeringHref(cat.slug, focus) : undefined}
                tone={cat.tone}
                rows={cat.offerings.map((o) => ({
                  icon: o.icon,
                  label: o.name,
                  desc: o.short,
                  href: offeringHref(cat.slug, o.slug),
                  tag: o.tag === "New" ? "New" : undefined,
                }))}
              />
            </div>
            <Divider />
            <FooterRow icon={cat.icon} label={`View all in ${cat.name}`} href={`/platform/${cat.slug}`} onNavigate={onNavigate} />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* right: preview slides in only on hover; the centred panel widens, so the menu shifts left */}
      <motion.div
        className="shrink-0 overflow-hidden border-line/10 bg-sunken/20"
        initial={false}
        animate={{ width: open ? 400 : 0, borderLeftWidth: open ? 1 : 0 }}
        transition={{ duration: 0.45, ease: EASE }}
        onMouseEnter={keep}
        onMouseLeave={hideSoon}
      >
        <div className="h-full w-[400px] p-5">
          {open && <Preview catSlug={cat.slug} slug={focus} onNavigate={onNavigate} />}
        </div>
      </motion.div>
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
