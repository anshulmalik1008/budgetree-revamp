"use client";

/* Gift card brand showcase: two animated rows of the most-recognised logos,
   then a category wall. Every tile shows the brand's real logo. Brands come
   from Budgetree's own catalogue (500+ brands in total). */

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Search, X } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";
import { BRAND_LOGOS, GIFT_BRAND_GROUPS, POPULAR_BRANDS } from "@/data/giftBrands";
import { cn } from "@/components/ui";

function Logo({ name, className, sizes }: { name: string; className?: string; sizes: string }) {
  const src = BRAND_LOGOS[name];
  return (
    <Image
      src={src}
      alt={`${name} logo`}
      fill
      sizes={sizes}
      unoptimized={src.endsWith(".svg") || src.includes("/wikipedia/en/")}
      className={cn("object-contain", className)}
    />
  );
}

function LogoRow({ items, reverse }: { items: string[]; reverse?: boolean }) {
  return (
    <div className="marquee-paused relative overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      <div className={cn("flex w-max", reverse ? "animate-marquee-rev" : "animate-marquee")} style={{ animationDuration: "60s" }}>
        {[0, 1].map((k) => (
          <div key={k} className="flex gap-3 pr-3 sm:gap-4 sm:pr-4" aria-hidden={k === 1}>
            {items.map((b) => (
              <div
                key={b}
                title={b}
                className="relative h-[72px] w-[150px] shrink-0 rounded-2xl border border-line/10 bg-white shadow-[0_6px_24px_-14px_rgba(15,23,42,.35)] transition duration-300 hover:-translate-y-1 sm:h-[88px] sm:w-[184px]"
              >
                <Logo name={b} sizes="184px" className="p-4 sm:p-5" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function BrandShowcase({ title = true }: { title?: boolean }) {
  const [tab, setTab] = useState("all");
  const [q, setQ] = useState("");
  const [more, setMore] = useState(false);

  const all = useMemo(() => {
    const out: Array<{ b: string; g: string }> = [];
    const max = Math.max(...GIFT_BRAND_GROUPS.map((g) => g.brands.length));
    for (let i = 0; i < max; i++) for (const g of GIFT_BRAND_GROUPS) if (g.brands[i]) out.push({ b: g.brands[i], g: g.label });
    /* most-recognised brands first */
    const rank = (b: string) => (POPULAR_BRANDS.includes(b) ? POPULAR_BRANDS.indexOf(b) : 1000);
    return out.map((x, i) => ({ ...x, i })).sort((a, b) => rank(a.b) - rank(b.b) || a.i - b.i);
  }, []);
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (s) return all.filter((x) => x.b.toLowerCase().includes(s));
    return tab === "all" ? all : all.filter((x) => GIFT_BRAND_GROUPS.find((g) => g.key === tab)?.label === x.g);
  }, [tab, q, all]);
  const limited = tab === "all" && !q && !more;
  const shown = limited ? list.slice(0, 32) : list;
  const half = Math.ceil(POPULAR_BRANDS.length / 2);

  return (
    <div>
      {title && (
        <div className="mx-auto max-w-3xl text-center">
          <span className="bt-pill">
            <span className="h-1.5 w-1.5 rounded-full bg-current" /> Gift card catalogue
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold leading-[1.1] tracking-[-0.02em] text-fg sm:text-[2.7rem]">
            500+ brands. <span className="bt-grad-text">One catalogue.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[15px] leading-relaxed text-fg/60">
            The brands India shops, eats, travels and celebrates with - available as gift cards across our rewards, gifting and Gift Card API.
          </p>
        </div>
      )}

      {/* animated rows of the most recognised brands */}
      <div className="-mx-4 mt-10 space-y-2 sm:-mx-6">
        <LogoRow items={POPULAR_BRANDS.slice(0, half)} />
        <LogoRow items={POPULAR_BRANDS.slice(half)} reverse />
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-center">
        {[
          ["500+", "gift card brands"],
          [String(GIFT_BRAND_GROUPS.length), "categories"],
          ["Pan-India", "redemption"],
        ].map(([n, l]) => (
          <p key={l} className="text-sm text-fg/70">
            <span className="mr-1.5 font-display text-xl font-bold text-fg">{n}</span>
            {l}
          </p>
        ))}
      </div>

      {/* category wall */}
      <div className="mt-14 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="-mx-4 overflow-x-auto px-4 pb-1 [scrollbar-width:none] md:mx-0 md:px-0">
          <div className="flex w-max gap-2 md:w-auto md:flex-wrap">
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
        <label className="flex w-full shrink-0 items-center gap-2.5 rounded-full border border-line/15 bg-raise px-4 py-2.5 transition focus-within:border-electric/50 md:w-64">
          <Search className="h-4 w-4 shrink-0 text-fg/65" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search a brand" aria-label="Search gift card brands" className="min-w-0 flex-1 bg-transparent text-sm text-fg outline-none placeholder:text-fg/60" />
          {q && (
            <button onClick={() => setQ("")} aria-label="Clear search">
              <X className="h-4 w-4 text-fg/65" />
            </button>
          )}
        </label>
      </div>

      <motion.div layout className="mt-6 grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
        <AnimatePresence mode="popLayout">
          {shown.map(({ b }, i) => (
            <motion.div
              key={b}
              layout
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.25, delay: Math.min(i, 24) * 0.01 }}
              title={b}
              className="group relative aspect-[3/2] overflow-hidden rounded-xl border border-line/10 bg-white transition hover:-translate-y-0.5 hover:shadow-card"
            >
              <Logo name={b} sizes="(max-width: 640px) 30vw, (max-width: 1024px) 18vw, 140px" className="p-3 transition duration-300 group-hover:scale-105" />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full bg-black/75 px-1.5 py-1 text-center text-[10.5px] font-semibold text-white transition group-hover:translate-y-0">
                {b}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {shown.length === 0 && <p className="mt-6 text-center text-sm text-fg/70">Looking for a specific brand? Our full catalogue has 500+ - just ask us.</p>}

      <div className="mt-8 flex flex-col items-center gap-3 text-center">
        {limited ? (
          <button onClick={() => setMore(true)} className="rounded-full border border-line/20 bg-raise px-6 py-2.5 text-sm font-semibold text-fg transition hover:border-line/40">
            View more brands
          </button>
        ) : (
          <p className="text-sm text-fg/70">
            And many more - the full catalogue has 500+ brands.{" "}
            <a href="/contact?topic=sales&interest=gift%20cards" className="inline-flex items-center gap-1 font-semibold text-fg underline-offset-4 hover:underline">
              Ask for the complete list <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </p>
        )}
        <p className="text-[11px] text-fg/60">Brand names and logos are trademarks of their respective owners.</p>
      </div>
    </div>
  );
}
