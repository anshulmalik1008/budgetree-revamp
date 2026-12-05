"use client";

/* Hubble-style gift card brand wall - category tabs, search and animated
   tiles. Brand names come from Budgetree's own catalogue. */

import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import Image from "next/image";
import { BRAND_LOGOS, GIFT_BRAND_GROUPS } from "@/data/giftBrands";
import { cn } from "@/components/ui";

const PALETTE = ["#2563EB", "#0891B2", "#7C3AED", "#DB2777", "#EA580C", "#16A34A", "#CA8A04", "#4F46E5"];
const colorFor = (name: string) => PALETTE[name.split("").reduce((a, c) => a + c.charCodeAt(0), 0) % PALETTE.length];
const initials = (name: string) =>
  name
    .replace(/[^A-Za-z0-9 &]/g, "")
    .split(/\s+/)
    .filter((w) => w && w !== "&" && w.toLowerCase() !== "the")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

function Logo({ name }: { name: string }) {
  const [bad, setBad] = useState(false);
  const src = BRAND_LOGOS[name];
  return (
    <span className="relative flex aspect-[16/9] items-center justify-center bg-white p-3">
      {src && !bad ? (
        <Image
          src={src}
          alt={`${name} logo`}
          fill
          sizes="(max-width: 480px) 45vw, (max-width: 1024px) 25vw, 180px"
          unoptimized={src.endsWith(".svg")}
          onError={() => setBad(true)}
          className="object-contain p-3 transition duration-300 group-hover:scale-[1.04]"
        />
      ) : (
        <span className="grid h-11 w-11 place-items-center rounded-xl text-sm font-bold text-white" style={{ background: colorFor(name) }}>
          {initials(name)}
        </span>
      )}
    </span>
  );
}

export default function BrandShowcase({ title = true }: { title?: boolean }) {
  const [tab, setTab] = useState("all");
  const [q, setQ] = useState("");
  const [more, setMore] = useState(false);
  /* round-robin across categories so "All" shows variety first */
  const all = useMemo(() => {
    const out: Array<{ b: string; g: string }> = [];
    const max = Math.max(...GIFT_BRAND_GROUPS.map((g) => g.brands.length));
    for (let i = 0; i < max; i++) for (const g of GIFT_BRAND_GROUPS) if (g.brands[i]) out.push({ b: g.brands[i], g: g.label });
    return out;
  }, []);
  const list = useMemo(() => {
    const base = tab === "all" ? all : all.filter((x) => GIFT_BRAND_GROUPS.find((g) => g.key === tab)?.label === x.g);
    const s = q.trim().toLowerCase();
    return s ? all.filter((x) => x.b.toLowerCase().includes(s)) : base;
  }, [tab, q, all]);
  const limited = !more && !q && list.length > 24;
  const shown = limited ? list.slice(0, 24) : list;

  return (
    <div>
      {title && (
        <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="bt-pill">
              <span className="h-1.5 w-1.5 rounded-full bg-current" /> Gift card catalogue
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-[1.1] tracking-[-0.02em] text-fg sm:text-[2.7rem]">
              500+ brands people <span className="bt-grad-text">actually want.</span>
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-fg/60">
              Shopping, fashion, jewellery, food, groceries, travel, entertainment and more - a sample of the catalogue behind our rewards, gifting and Gift Card API.
            </p>
          </div>
          <label className="flex w-full items-center gap-2.5 rounded-full border border-line/15 bg-raise px-4 py-2.5 transition focus-within:border-electric/50 md:w-72">
            <Search className="h-4 w-4 shrink-0 text-fg/45" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search a brand" aria-label="Search gift card brands" className="min-w-0 flex-1 bg-transparent text-sm text-fg outline-none placeholder:text-fg/40" />
            {q && (
              <button onClick={() => setQ("")} aria-label="Clear search">
                <X className="h-4 w-4 text-fg/45" />
              </button>
            )}
          </label>
        </div>
      )}

      <div className="-mx-4 mt-7 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:px-0">
        <div className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
          {[{ key: "all", label: "All" }, ...GIFT_BRAND_GROUPS].map((g) => (
            <button
              key={g.key}
              onClick={() => {
                setTab(g.key);
                setQ("");
                setMore(false);
              }}
              className={cn(
                "whitespace-nowrap rounded-full border px-4 py-2 text-[13px] font-semibold transition",
                tab === g.key && !q ? "border-fg bg-fg text-[rgb(var(--c-base))]" : "border-line/15 bg-raise text-fg/65 hover:border-line/30 hover:text-fg"
              )}
            >
              {g.label}
            </button>
          ))}
        </div>
      </div>

      <motion.div layout className="mt-6 grid grid-cols-2 gap-2.5 min-[480px]:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        <AnimatePresence mode="popLayout">
          {shown.map(({ b, g }, i) => (
            <motion.div
              key={b}
              layout
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.25, delay: Math.min(i, 24) * 0.012 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-line/10 bg-raise transition hover:-translate-y-0.5 hover:border-line/25 hover:shadow-card"
            >
              <Logo name={b} />
              <span className="min-w-0 border-t border-line/10 px-3 py-2.5">
                <span className="block truncate text-[13px] font-semibold text-fg">{b}</span>
                <span className="block truncate text-[11px] text-fg/45">{g}</span>
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      {limited && (
        <div className="mt-6 flex justify-center">
          <button onClick={() => setMore(true)} className="rounded-full border border-line/20 bg-raise px-6 py-2.5 text-sm font-semibold text-fg transition hover:border-line/40">
            Show all {list.length} {tab === "all" ? "featured brands" : "brands"}
          </button>
        </div>
      )}
      {shown.length === 0 && <p className="mt-6 text-sm text-fg/55">Not in this preview - ask us, the full catalogue has 500+ brands.</p>}
      <p className="mt-5 text-xs text-fg/45">Brand names are trademarks of their owners. Availability varies by programme.</p>
    </div>
  );
}
