"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, BookOpen, Code2, FileText, Newspaper, PhoneCall, Users } from "lucide-react";
import { useState } from "react";
import { CATEGORIES, INDUSTRIES, offeringHref } from "@/data/portfolio";
import { EASE, cn } from "../ui";
import { col } from "../shared";

export type MenuKey = "products" | "solutions" | "developers" | "company";

/* Products: Juspay-style - category rail on the left, offerings on the right */
function ProductsPanel({ onNavigate }: { onNavigate: () => void }) {
  const [hover, setHover] = useState(0);
  const cat = CATEGORIES[hover];
  return (
    <div className="grid w-[min(1040px,94vw)] grid-cols-[260px_1fr] overflow-hidden rounded-3xl border border-line/10 bg-raise shadow-card">
      <div className="border-r border-line/10 bg-sunken/40 p-2.5">
        {CATEGORIES.map((c, i) => (
          <a
            key={c.slug}
            href={`/platform/${c.slug}`}
            onMouseEnter={() => setHover(i)}
            onFocus={() => setHover(i)}
            onClick={onNavigate}
            className={cn(
              "relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition",
              i === hover ? "text-fg" : "text-fg/60 hover:text-fg"
            )}
          >
            {i === hover && (
              <motion.span layoutId="mega-hl" className="absolute inset-0 rounded-xl bg-raise shadow-sm" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
            )}
            <span className="relative grid h-8 w-8 place-items-center rounded-lg" style={{ background: col(c.tone, 0.15), color: col(c.tone) }}>
              <c.icon className="h-4 w-4" />
            </span>
            <span className="relative">{c.name}</span>
            <span className="relative ml-auto text-[10px] text-fg/35">{c.index}</span>
          </a>
        ))}
      </div>
      <div className="relative p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={cat.slug}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.22, ease: EASE }}
          >
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: col(cat.tone) }}>{cat.eyebrow}</p>
                <p className="mt-1 max-w-md font-display text-lg font-semibold leading-snug text-fg">{cat.headline}</p>
              </div>
              <a href={`/platform/${cat.slug}`} onClick={onNavigate} className="group inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line/15 px-3 py-1.5 text-xs font-semibold text-fg/75 hover:border-acc/50 hover:text-fg">
                View all <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-1.5">
              {cat.offerings.map((o, i) => (
                <motion.a
                  key={o.slug}
                  href={offeringHref(cat.slug, o.slug)}
                  onClick={onNavigate}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="group flex items-start gap-3 rounded-xl p-3 transition hover:bg-line/5"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-line/10 bg-base/50 transition group-hover:scale-105" style={{ color: col(cat.tone) }}>
                    <o.icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="flex items-center gap-1.5 text-sm font-semibold text-fg">
                      {o.name}
                      {o.tag && <span className="rounded-full bg-volt px-1.5 py-px text-[9px] font-bold uppercase text-coal">{o.tag}</span>}
                    </span>
                    <span className="mt-0.5 block text-xs leading-snug text-fg/55">{o.short}</span>
                  </span>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
        <div className="mt-5 flex items-center justify-between rounded-2xl bg-volt/90 px-4 py-3 text-coal">
          <p className="text-sm font-semibold">Not sure where to start? We will map the right products for you.</p>
          <a href="/demo" onClick={onNavigate} className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-coal px-3.5 py-1.5 text-xs font-bold text-paper">
            Book a demo <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}

function SimplePanel({
  items,
  feature,
  onNavigate,
}: {
  items: Array<{ icon: typeof Users; label: string; desc: string; href: string }>;
  feature?: { title: string; desc: string; href: string; cta: string };
  onNavigate: () => void;
}) {
  return (
    <div className={cn("grid overflow-hidden rounded-3xl border border-line/10 bg-raise shadow-card", feature ? "w-[640px] grid-cols-[1fr_220px]" : "w-[380px]")}>
      <div className="p-2.5">
        {items.map((it, i) => (
          <motion.a
            key={it.label}
            href={it.href}
            onClick={onNavigate}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.03 }}
            className="group flex items-start gap-3 rounded-xl p-3 transition hover:bg-line/5"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-acc/10 text-acc">
              <it.icon className="h-4 w-4" />
            </span>
            <span>
              <span className="flex items-center gap-1 text-sm font-semibold text-fg">
                {it.label}
                <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" />
              </span>
              <span className="block text-xs text-fg/55">{it.desc}</span>
            </span>
          </motion.a>
        ))}
      </div>
      {feature && (
        <a href={feature.href} onClick={onNavigate} className="group relative flex flex-col justify-end overflow-hidden bg-sunken/60 p-5">
          <span className="absolute -right-10 -top-10 h-40 w-40 rounded-full glow-volt" />
          <p className="relative font-display text-lg font-semibold leading-snug text-fg">{feature.title}</p>
          <p className="relative mt-1 text-xs text-fg/60">{feature.desc}</p>
          <span className="relative mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-acc">
            {feature.cta} <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </span>
        </a>
      )}
    </div>
  );
}

export function MenuPanel({ which, onNavigate }: { which: MenuKey; onNavigate: () => void }) {
  if (which === "products") return <ProductsPanel onNavigate={onNavigate} />;
  if (which === "solutions")
    return (
      <SimplePanel
        onNavigate={onNavigate}
        items={INDUSTRIES.map((i) => ({ icon: i.icon, label: i.name, desc: i.desc, href: "/solutions" }))}
        feature={{ title: "See Budgetree in your industry", desc: "Programs we run for brands like yours.", href: "/solutions", cta: "All solutions" }}
      />
    );
  if (which === "developers")
    return (
      <SimplePanel
        onNavigate={onNavigate}
        items={[
          { icon: BookOpen, label: "Documentation", desc: "Guides to integrate every product", href: "/developers/docs" },
          { icon: Code2, label: "API Reference", desc: "Endpoints, payloads and webhooks", href: "/developers/api-reference" },
          { icon: FileText, label: "Integration guide", desc: "Sandbox to production, step by step", href: "/developers/integration" },
        ]}
        feature={{ title: "APIs for gifts, travel, gold, bills & payouts", desc: "One auth, one set of conventions.", href: "/platform/apis", cta: "Explore APIs" }}
      />
    );
  return (
    <SimplePanel
      onNavigate={onNavigate}
      items={[
        { icon: Users, label: "About us", desc: "Our journey since 2019", href: "/about" },
        { icon: BookOpen, label: "Blog", desc: "Ideas on loyalty, rewards and payments", href: "/blog" },
        { icon: Newspaper, label: "Newsroom", desc: "Launches and announcements", href: "/news-page" },
        { icon: PhoneCall, label: "Contact", desc: "Talk to our team", href: "/contact" },
      ]}
    />
  );
}
