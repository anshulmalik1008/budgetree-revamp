"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  Mail,
  MapPin,
  Megaphone,
  ShieldCheck,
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
  UsersRound,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { useRef, useState } from "react";
import { CATEGORIES, offeringHref } from "@/data/portfolio";
import { INDUSTRIES_FULL, INDUSTRY_GROUPS, productRef } from "@/data/industries";
import { POSTS } from "@/data/blog";
import { LOYALTY_GROUPS, LOYALTY_PAGES, loyaltyHref } from "@/data/loyaltySolutions";
import { EASE, cn } from "../ui";
import { col } from "../shared";
import Scene3D from "./Scene3D";

export type MenuKey = "products" | "loyalty" | "solutions" | "services" | "developers" | "resources" | "about";

/* Hubble-style menu building blocks:
   a small grey section label, a two-column grid of rows (icon tile + title
   [+ one-line description]), thin dividers, and an "All ... ->" footer row. */

type Row = { icon: LucideIcon; label: string; desc?: string; href: string; tag?: string; external?: boolean };

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="px-3 pb-2 text-xs font-medium text-fg/65">{children}</p>;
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
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.012, duration: 0.16 }}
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
              {r.external && <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-fg/65" />}
            </span>
            {r.desc && <span className="mt-0.5 block truncate text-[13px] leading-snug text-fg/65">{r.desc}</span>}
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
      <ArrowRight className="h-4 w-4 text-fg/65 transition-transform group-hover:translate-x-1 group-hover:text-fg" />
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
                  <span className="block text-[12px] leading-snug text-fg/70">{f.desc}</span>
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
              <p className={cn("px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-fg/60", i > 0 && "mt-3")}>{c.group}</p>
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
              {i === hover && <ArrowRight className="relative h-3.5 w-3.5 text-fg/65" />}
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
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.06 } }}
            transition={{ duration: 0.16, ease: EASE }}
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

function LoyaltyPanel({ onNavigate }: { onNavigate: () => void }) {
  const icons = { "consumer-promotions": Megaphone, "store-activations": Store, "rewards-incentives": Gift, "loyalty-solutions": UsersRound };
  return (
    <Panel className="w-[min(1080px,96vw)]">
      <div className="grid gap-3 p-3 sm:grid-cols-2 xl:grid-cols-4">
        {LOYALTY_GROUPS.map((group) => {
          const Icon = icons[group.id];
          return (
            <section key={group.id} className="rounded-2xl border border-line/10 bg-base/50 p-3">
              <a href={loyaltyHref(group.id)} onClick={onNavigate} className="flex items-center gap-2.5 rounded-xl px-2 py-2 hover:bg-line/[0.06]">
                <span className="grid h-9 w-9 place-items-center rounded-xl" style={{ color: group.color, backgroundColor: group.color + "18" }}>
                  <Icon className="h-4 w-4" />
                </span>
                <span className="text-sm font-bold text-fg">{group.name}</span>
              </a>
              <p className="px-2 pb-2 text-xs leading-relaxed text-fg/60">{group.description}</p>
              <div className="space-y-0.5">
                {LOYALTY_PAGES.filter((page) => page.group === group.id).map((page) => (
                  <a key={page.slug} href={loyaltyHref(page.slug)} onClick={onNavigate} className="group flex items-center justify-between gap-2 rounded-lg px-2 py-2 text-[12px] font-medium leading-snug text-fg/75 hover:bg-line/[0.06] hover:text-fg">
                    {page.name}
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-fg/55 group-hover:text-fg" />
                  </a>
                ))}
              </div>
            </section>
          );
        })}
      </div>
      <div className="border-t border-line/10 p-2">
        <FooterRow icon={UsersRound} label="Explore all loyalty solutions" href="/loyalty" onNavigate={onNavigate} />
      </div>
    </Panel>
  );
}

/* ---------------- Solutions: Juspay-style 3 columns ----------------
   left = industry groups, middle = industries in the group,
   right = preview of the hovered industry (headline, who, top plays) */

function IndustryPreview({ slug, onNavigate }: { slug: string; onNavigate: () => void }) {
  const ind = INDUSTRIES_FULL.find((x) => x.slug === slug)!;
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={ind.slug}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.25, ease: EASE }}
        className="flex h-full flex-col"
      >
        <div className="rounded-2xl p-4" style={{ background: `linear-gradient(160deg, ${col(ind.tone, 0.18)}, ${col(ind.tone, 0.04)})` }}>
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-raise shadow-sm" style={{ color: col(ind.tone) }}>
            <ind.icon className="h-5 w-5" />
          </span>
          <p className="mt-3 text-lg font-bold leading-tight text-fg">{ind.name}</p>
          <p className="mt-1 text-[13px] leading-snug text-fg/65">{ind.headline}</p>
          <div className="mt-3 flex flex-wrap gap-1">
            {ind.audiences.map((a) => (
              <span key={a} className="rounded-full bg-raise/80 px-2 py-0.5 text-[10.5px] font-medium text-fg/70">{a}</span>
            ))}
          </div>
        </div>
        <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-fg/65">Top use cases</p>
        <ul className="mt-2 space-y-1.5">
          {ind.plays.slice(0, 4).map((p, i) => {
            const ref = productRef(p.product)!;
            return (
              <motion.li key={p.title} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.06 + i * 0.05 }}>
                <a href={ref.href} onClick={onNavigate} className="flex items-start gap-2.5 rounded-lg p-1.5 transition hover:bg-line/[0.06]">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md" style={{ background: col(ref.cat.tone, 0.15), color: col(ref.cat.tone) }}>
                    <ref.offering.icon className="h-3.5 w-3.5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[13px] font-semibold leading-tight text-fg">{p.title}</span>
                    <span className="block truncate text-[11.5px] text-fg/65">{ref.offering.name}</span>
                  </span>
                </a>
              </motion.li>
            );
          })}
        </ul>
        <div className="mt-auto flex items-center gap-2 pt-4">
          <a href={`/solutions/${ind.slug}`} onClick={onNavigate} className="group inline-flex items-center gap-1.5 rounded-full bg-volt px-4 py-2 text-xs font-bold text-coal transition hover:bg-coal hover:text-paper">
            All {ind.plays.length} use cases <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </a>
          <a href="/demo" onClick={onNavigate} className="rounded-full border border-line/15 px-4 py-2 text-xs font-semibold text-fg/75 transition hover:border-line/30 hover:text-fg">
            Book demo
          </a>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

function SolutionsPanel({ onNavigate }: { onNavigate: () => void }) {
  const [group, setGroup] = useState(0);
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
  const g = INDUSTRY_GROUPS[group];
  const list = INDUSTRIES_FULL.filter((i) => i.group === g);
  const open = focus !== null;

  return (
    <Panel className="flex">
      <div className="w-[230px] shrink-0 border-r border-line/10 bg-sunken/30 p-2.5">
        <p className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-fg/60">Industries</p>
        {INDUSTRY_GROUPS.map((name, i) => (
          <button
            key={name}
            type="button"
            onMouseEnter={() => {
              setGroup(i);
              keep();
              setFocus(null);
            }}
            onFocus={() => setGroup(i)}
            className={cn("relative flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-semibold transition", i === group ? "text-fg" : "text-fg/60 hover:text-fg")}
          >
            {i === group && <motion.span layoutId="sol-hl" className="absolute inset-0 rounded-xl bg-raise shadow-sm ring-1 ring-line/10" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
            <span className="relative flex-1 leading-tight">{name}</span>
            <span className="relative text-[11px] font-medium text-fg/60">{INDUSTRIES_FULL.filter((x) => x.group === name).length}</span>
          </button>
        ))}
        <div className="mx-3 my-3 h-px bg-line/10" />
        <a href="/solutions#matrix" onClick={onNavigate} className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-fg/65 transition hover:bg-line/[0.05] hover:text-fg">
          <Building2 className="h-4 w-4" /> Product x industry map
        </a>
      </div>

      <motion.div className="max-h-[min(640px,80vh)] shrink-0 overflow-y-auto p-3" initial={false} animate={{ width: open ? 470 : 560 }} transition={{ duration: 0.45, ease: EASE }}>
        <motion.div key={g} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.18 }} onMouseLeave={hideSoon}>
          <SectionLabel>{g}</SectionLabel>
          <div className="grid gap-0.5">
            {list.map((ind) => (
              <a
                key={ind.slug}
                href={`/solutions/${ind.slug}`}
                onClick={onNavigate}
                onMouseEnter={() => {
                  keep();
                  setFocus(ind.slug);
                }}
                onFocus={() => setFocus(ind.slug)}
                className={cn("group flex items-center gap-3 rounded-xl px-3 py-2.5 transition hover:bg-line/[0.06]", focus === ind.slug && "bg-line/[0.06]")}
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px]" style={{ background: col(ind.tone, 0.14), color: col(ind.tone) }}>
                  <ind.icon className="h-[18px] w-[18px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px] font-semibold leading-tight text-fg">{ind.name}</span>
                  <span className="mt-0.5 block truncate text-[13px] text-fg/65">{ind.short}</span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-fg/65 transition group-hover:translate-x-0.5 group-hover:text-fg" />
              </a>
            ))}
          </div>
        </motion.div>
        <Divider />
        <FooterRow icon={Building2} label={`All ${INDUSTRIES_FULL.length} industry solutions`} href="/solutions" onNavigate={onNavigate} />
      </motion.div>

      <motion.div className="shrink-0 overflow-hidden border-line/10 bg-sunken/20" initial={false} animate={{ width: open ? 360 : 0, borderLeftWidth: open ? 1 : 0 }} transition={{ duration: 0.45, ease: EASE }} onMouseEnter={keep} onMouseLeave={hideSoon}>
        <div className="h-full w-[360px] p-5">{open && <IndustryPreview slug={focus} onNavigate={onNavigate} />}</div>
      </motion.div>
    </Panel>
  );
}

/* ---------------- Developers: links + live code card ---------------- */

const CODE_LINES = [
  ["$", "curl -X POST $BT_BASE_URL/v1/payouts \\"],
  ["", '  -H "Authorization: Bearer $BT_KEY" \\'],
  ["", '  -H "X-Signature: $SIG" \\'],
  ["", "  -d '{ \"amount\": 5000, \"mode\": \"UPI\" }'"],
  [">", '{ "status": "PROCESSING", "id": "po_8f2k" }'],
  [">", 'webhook: payout.success  UTR 4271...'],
];

function DevelopersPanel({ onNavigate }: { onNavigate: () => void }) {
  return (
    <Panel className="flex w-[min(1040px,96vw)]">
      <div className="flex-1 p-3">
        <SectionLabel>Get started</SectionLabel>
        <RowGrid
          onNavigate={onNavigate}
          rows={[
            { icon: Rocket, label: "Get sandbox access", desc: "Test keys and sample data", href: "/demo" },
            { icon: BookOpen, label: "Documentation", desc: "Guides for every product", href: "/developers/docs" },
            { icon: FileText, label: "API reference", desc: "Endpoints, fields, errors", href: "/developers/api-reference" },
            { icon: Workflow, label: "Integration guide", desc: "SDK, API or white-label", href: "/developers/integration" },
          ]}
        />
        <Divider />
        <SectionLabel>APIs & SDKs</SectionLabel>
        <RowGrid
          onNavigate={onNavigate}
          rows={[
            { icon: Smartphone, label: "Reward store SDK", href: offeringHref("rewards", "reward-store") },
            { icon: Banknote, label: "Payout API", href: offeringHref("payments", "payouts") },
            { icon: Code2, label: "Gift card API", href: offeringHref("apis", "gift-card-api") },
            { icon: Plane, label: "Travel APIs", href: offeringHref("apis", "travel-api") },
            { icon: Fingerprint, label: "Verification APIs", href: offeringHref("apis", "verification-apis") },
            { icon: Receipt, label: "BBPS bill payment API", href: offeringHref("apis", "bbps-api") },
            { icon: Sparkles, label: "Gold & silver API", href: offeringHref("apis", "gold-silver-api") },
            { icon: Package, label: "Merchandise API", href: offeringHref("apis", "merchandise-api") },
          ]}
        />
        <Divider />
        <FooterRow icon={Braces} label="View all APIs & integrations" href="/platform/apis" onNavigate={onNavigate} />
      </div>
      <div className="bt-on-dark hidden w-[380px] shrink-0 flex-col border-l border-line/10 bg-[#070B10] p-5 text-white lg:flex">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-2 text-[11px] text-white/40">payout.sh - illustrative</span>
        </div>
        <div className="mt-4 space-y-1.5 font-mono text-[11.5px] leading-relaxed">
          {CODE_LINES.map(([p, t], i) => (
            <motion.p key={i} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.18 }} className="whitespace-pre-wrap break-all">
              <span className={p === ">" ? "text-[#8CF0B3]" : "text-[#6E9BFF]"}>{p} </span>
              <span className={p === ">" ? "text-white/70" : "text-white/90"}>{t}</span>
            </motion.p>
          ))}
        </div>
        <div className="mt-auto grid grid-cols-2 gap-2 pt-5 text-[11.5px]">
          {["REST + webhooks", "Sandbox keys", "Signed requests", "Key rotation"].map((t) => (
            <span key={t} className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-2 text-white/75">
              <Check className="h-3.5 w-3.5 text-[#CDFB47]" /> {t}
            </span>
          ))}
        </div>
      </div>
    </Panel>
  );
}

/* ---------------- Resources: blog, newsroom, services ---------------- */

function ServicesPanel({ onNavigate }: { onNavigate: () => void }) {
  return (
    <Panel className="flex w-[min(860px,96vw)]">
      <div className="flex-1 p-3">
        <SectionLabel>Services</SectionLabel>
        <RowGrid
          onNavigate={onNavigate}
          rows={[
            { icon: Gift, label: "SuperGift Card", desc: "One gift, many brands", href: "/supergift" },
            { icon: ShoppingBag, label: "Corporate Gifts", desc: "Gift cards, hampers & merchandise", href: "/corporate-gifts" },
            { icon: QrCode, label: "Digital QR", desc: "QR cashback straight to UPI", href: "/digital-qr" },
            { icon: Code2, label: "Gift Card API", desc: "500+ brands, one API", href: "/gift-card-api" },
            { icon: Sparkles, label: "Digital Marketing", desc: "SEO, ads, social & content", href: "/digital-marketing" },
            { icon: Workflow, label: "Software Services", desc: "Apps, APIs, cloud & integrations", href: "/software-services" },
          ]}
        />
      </div>
      <a
        href="/supergift"
        onClick={onNavigate}
        className="group relative hidden w-[300px] shrink-0 overflow-hidden border-l border-line/10 bg-black p-5 text-white md:block"
      >
        <span className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
        <span className="relative text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white/50">Featured</span>
        <span className="relative mt-3 flex h-[118px] items-center justify-center">
          {[-14, 6].map((r, i) => (
            <motion.span
              key={r}
              initial={{ rotate: 0, y: 8, opacity: 0 }}
              animate={{ rotate: r, y: 0, opacity: 1 }}
              transition={{ delay: 0.05 + i * 0.08, type: "spring", stiffness: 160, damping: 16 }}
              className="absolute h-[104px] w-[72px] rounded-[10px] border border-white/15 bg-gradient-to-br from-zinc-800 to-black shadow-xl transition-transform duration-500 group-hover:scale-105"
              style={{ left: `calc(50% - ${i ? 6 : 66}px)` }}
            >
              <span className="absolute left-2 top-2 font-display text-[17px] font-black leading-none text-zinc-400 [writing-mode:vertical-rl] rotate-180">SUPER</span>
            </motion.span>
          ))}
        </span>
        <span className="relative mt-3 block font-display text-lg font-bold">SuperGift Card</span>
        <span className="relative mt-1 block text-[13px] leading-snug text-white/60">One card, 19+ partner brands. Physical & digital, redeemable pan-India.</span>
        <span className="relative mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-white">
          Explore SuperGift <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </a>
    </Panel>
  );
}

function ResourcesPanel({ onNavigate }: { onNavigate: () => void }) {
  const latest = POSTS.slice(0, 2);
  return (
    <Panel className="flex w-[min(720px,96vw)]">
      <div className="w-[300px] shrink-0 p-3">
        <SectionLabel>Resources</SectionLabel>
        <div className="grid gap-0.5 [&>div]:grid-cols-1">
          <RowGrid
            onNavigate={onNavigate}
            rows={[
              { icon: BookOpen, label: "Blog", desc: "Loyalty, rewards & payouts insights", href: "/blog" },
              { icon: Newspaper, label: "Newsroom", desc: "Launches & announcements", href: "/news-page" },
            ]}
          />
        </div>
      </div>
      <div className="hidden flex-1 border-l border-line/10 bg-sunken/20 p-4 md:block">
        <p className="px-1 pb-2 text-xs font-medium text-fg/65">Latest from the blog</p>
        <div className="grid grid-cols-2 gap-2.5">
          {latest.map((p, i) => (
            <motion.a key={p.slug} href={`/blog/${p.slug}`} onClick={onNavigate} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 + i * 0.08 }} className="group block overflow-hidden rounded-2xl border border-line/10 bg-raise transition hover:border-line/25">
              <div className="h-24 overflow-hidden bg-sunken">
                <img src={p.image} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
              </div>
              <div className="p-3">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-electric">{p.category}</p>
                <p className="mt-1 line-clamp-2 text-[13px] font-semibold leading-snug text-fg">{p.title.replace(/ \| Budgetree$/, "")}</p>
              </div>
            </motion.a>
          ))}
        </div>
        <a href="/blog" onClick={onNavigate} className="mt-3 flex items-center gap-1.5 px-1 text-sm font-semibold text-fg/70 hover:text-fg">
          All articles <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </Panel>
  );
}

/* ---------------- About: story, awards, trust + contact card ---------------- */

const TRUST_MARKS = [
  { img: "/images/recognition/outlook-award.webp", label: "Outlook Business award" },
  { img: "/images/iso-27001-2022-badge.svg", label: "ISO/IEC 27001:2022" },
  { img: "/images/recognition/face-member.webp", label: "FACE member" },
  { img: "/images/recognition/dpiit.webp", label: "DPIIT recognised" },
];

function AboutPanel({ onNavigate }: { onNavigate: () => void }) {
  return (
    <Panel className="flex w-[min(880px,96vw)]">
      <div className="flex-1 p-3">
        <SectionLabel>About Budgetree</SectionLabel>
        <RowGrid
          onNavigate={onNavigate}
          rows={[
            { icon: Rocket, label: "Our story", desc: "From gift cards in 2019 to 10 solutions", href: "/about#story" },
            { icon: Award, label: "Awards & recognition", desc: "Outlook Business, ET Now, CHRO", href: "/about#awards" },
            { icon: ShieldCheck, label: "Certifications & trust", desc: "ISO 27001, FACE, DPIIT", href: "/about#trust" },
            { icon: Users, label: "Clients & partners", desc: "250+ enterprises across India", href: "/about#network" },
          ]}
        />
        <Divider />
        <div className="grid grid-cols-4 gap-2 px-3 pb-1">
          {TRUST_MARKS.map((t) => (
            <a key={t.label} href="/about#trust" onClick={onNavigate} className="group flex flex-col items-center gap-1.5 rounded-xl p-2 text-center transition hover:bg-line/[0.05]">
              <span className="grid h-12 w-12 place-items-center overflow-hidden rounded-full bg-white p-1 shadow-sm ring-1 ring-black/5 transition group-hover:scale-105">
                <img src={t.img} alt="" className="h-full w-full object-contain" />
              </span>
              <span className="text-[10.5px] font-medium leading-tight text-fg/60">{t.label}</span>
            </a>
          ))}
        </div>
      </div>
      <div className="w-[300px] shrink-0 border-l border-line/10 bg-sunken/20 p-5">
        <p className="text-xs font-medium text-fg/65">Contact us</p>
        <p className="mt-2 text-lg font-bold leading-tight text-fg">Talk to our team</p>
        <div className="mt-4 space-y-3 text-sm">
          <a href="mailto:sales@budgetree.in" className="flex items-center gap-3 text-fg/80 hover:text-fg">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-electric/10 text-electric"><Mail className="h-4 w-4" /></span>
            sales@budgetree.in
          </a>
          <a href="tel:+919193911100" className="flex items-center gap-3 text-fg/80 hover:text-fg">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-electric/10 text-electric"><PhoneCall className="h-4 w-4" /></span>
            +91 91939 11100
          </a>
          <p className="flex items-center gap-3 text-fg/80">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-electric/10 text-electric"><MapPin className="h-4 w-4" /></span>
            Greater Noida, Uttar Pradesh, India
          </p>
        </div>
        <div className="mt-5 flex gap-2">
          <a href="/contact" onClick={onNavigate} className="inline-flex items-center gap-1.5 rounded-full bg-volt px-4 py-2 text-xs font-bold text-coal transition hover:bg-coal hover:text-paper">
            Contact page <ArrowRight className="h-3.5 w-3.5" />
          </a>
          <a href="/demo" onClick={onNavigate} className="rounded-full border border-line/15 px-4 py-2 text-xs font-semibold text-fg/75 hover:text-fg">
            Book demo
          </a>
        </div>
      </div>
    </Panel>
  );
}

export function MenuPanel({ which, onNavigate }: { which: MenuKey; onNavigate: () => void }) {
  if (which === "products") return <ProductsPanel onNavigate={onNavigate} />;
  if (which === "loyalty") return <LoyaltyPanel onNavigate={onNavigate} />;
  if (which === "solutions") return <SolutionsPanel onNavigate={onNavigate} />;
  if (which === "developers") return <DevelopersPanel onNavigate={onNavigate} />;
  if (which === "about") return <AboutPanel onNavigate={onNavigate} />;
  if (which === "services") return <ServicesPanel onNavigate={onNavigate} />;
  return <ResourcesPanel onNavigate={onNavigate} />;
}
