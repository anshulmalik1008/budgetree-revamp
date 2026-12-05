"use client";

/* Hero animations for the service pages. Each one is unique to its service.
   Everything is drawn with CSS/SVG and scales with its container, so it stays
   sharp on phones, laptops and TVs. Illustrative only - no figures. */

import { AnimatePresence, motion } from "framer-motion";
import { BarChart3, Check, Cloud, Code2, Gift, IndianRupee, Mail, Megaphone, Package, Search, Smartphone, Sparkles, Users, Zap } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { SUPERGIFT_BRANDS } from "@/data/services";

const loop = { repeat: Infinity, ease: "easeInOut" as const };

function useCycle(n: number, ms: number) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % n), ms);
    return () => clearInterval(t);
  }, [n, ms]);
  return i;
}

/* ------------------------------------------------------------ SuperGift */

function SuperCard({ tone = 0 }: { tone?: number }) {
  return (
    <div
      className="relative h-full w-full overflow-hidden rounded-[11%] border border-white/15"
      style={{
        background: tone ? "linear-gradient(150deg,#1c1c1f,#050505 60%)" : "linear-gradient(160deg,#141416,#000 55%)",
        boxShadow: "0 30px 60px -20px rgba(0,0,0,.9), inset 0 1px 0 rgba(255,255,255,.08)",
      }}
    >
      <span
        className="absolute left-[9%] top-[7%] select-none font-display font-black leading-none tracking-[-0.02em]"
        style={{
          writingMode: "vertical-rl",
          transform: "rotate(180deg)",
          fontSize: "clamp(18px, 7.6cqw, 54px)",
          backgroundImage: "linear-gradient(180deg,#9CA3AF,#4B5563 70%)",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
        }}
      >
        SUPER
      </span>
      <span className="absolute bottom-[6%] right-[8%] font-display text-[clamp(7px,1.6cqw,11px)] font-semibold tracking-wide text-white/40">budgetree</span>
      <span className="absolute inset-0 bg-[linear-gradient(115deg,transparent_35%,rgba(255,255,255,.09)_50%,transparent_65%)]" />
    </div>
  );
}

export function SuperCards() {
  const i = useCycle(SUPERGIFT_BRANDS.length, 1500);
  const angles = [-58, 62, 182];
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[560px]" style={{ containerType: "inline-size" }}>
      {/* light arc */}
      <motion.div className="absolute inset-[6%] rounded-full" animate={{ rotate: 360 }} transition={{ duration: 22, repeat: Infinity, ease: "linear" }}>
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: "conic-gradient(from 180deg, transparent 0deg, rgba(255,255,255,0) 60deg, rgba(255,255,255,.95) 140deg, rgba(255,255,255,0) 220deg, transparent 360deg)",
            WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1.5px))",
            mask: "radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1.5px))",
          }}
        />
        <div
          className="absolute inset-0 rounded-full blur-xl"
          style={{
            background: "conic-gradient(from 180deg, transparent 0deg, rgba(255,255,255,0) 80deg, rgba(255,255,255,.45) 140deg, rgba(255,255,255,0) 200deg, transparent 360deg)",
            WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 26px), #000 calc(100% - 6px))",
            mask: "radial-gradient(farthest-side, transparent calc(100% - 26px), #000 calc(100% - 6px))",
          }}
        />
      </motion.div>
      <div className="absolute inset-[30%] rounded-full bg-white/[0.06] blur-3xl" />

      {/* pinwheel of cards */}
      <motion.div className="absolute inset-0" animate={{ rotate: [0, 360] }} transition={{ duration: 60, repeat: Infinity, ease: "linear" }}>
        {angles.map((a, k) => (
          <motion.div
            key={a}
            className="absolute left-1/2 top-1/2 h-0 w-0"
            initial={{ rotate: 0, scale: 0.5, opacity: 0 }}
            animate={{ rotate: a, scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 70, damping: 14, delay: 0.3 + k * 0.15 }}
          >
            <motion.div
              className="absolute"
              style={{ width: "27cqw", height: "36cqw", left: "-6cqw", top: "-37cqw" }}
              animate={{ y: ["0cqw", "-1.6cqw", "0cqw"] }}
              transition={{ ...loop, duration: 5 + k, delay: k * 0.6 }}
            >
              <SuperCard tone={k % 2} />
            </motion.div>
          </motion.div>
        ))}
      </motion.div>

      {/* redeem-at ticker */}
      <div className="absolute right-[2%] top-[6%] flex items-center gap-2 rounded-full border border-white/15 bg-black/70 py-1.5 pl-3 pr-1.5 text-[12px] text-white/70 backdrop-blur sm:text-[13px]">
        Redeem at
        <span className="relative inline-flex h-7 min-w-[118px] items-center justify-center overflow-hidden rounded-full bg-white px-3 font-display font-bold text-black">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span key={i} initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -18, opacity: 0 }} transition={{ duration: 0.35 }} className="whitespace-nowrap">
              {SUPERGIFT_BRANDS[i]}
            </motion.span>
          </AnimatePresence>
        </span>
      </div>
      <motion.div
        className="absolute bottom-[5%] left-[2%] flex items-center gap-3 rounded-2xl border border-white/15 bg-black/70 px-4 py-3 backdrop-blur"
        animate={{ y: [0, -6, 0] }}
        transition={{ ...loop, duration: 6 }}
      >
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-white text-black">
          <Gift className="h-4 w-4" />
        </span>
        <span>
          <span className="block text-sm font-bold text-white">One card</span>
          <span className="block text-xs text-white/55">19+ partner brands</span>
        </span>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------ shared frame */

function Stage({ hue, children }: { hue: [string, string]; children: ReactNode }) {
  return (
    <div className="relative mx-auto aspect-[5/4] w-full max-w-[580px] overflow-hidden rounded-[2rem] border border-line/10 bg-raise shadow-card" style={{ containerType: "inline-size" }}>
      <div className="dot-grid absolute inset-0 opacity-60" />
      <div className="absolute -left-1/4 -top-1/4 h-3/4 w-3/4 rounded-full opacity-20 blur-3xl" style={{ background: hue[0] }} />
      <div className="absolute -bottom-1/4 -right-1/4 h-3/4 w-3/4 rounded-full opacity-15 blur-3xl" style={{ background: hue[1] }} />
      {children}
    </div>
  );
}

function Chip({ children, className, delay = 0 }: { children: ReactNode; className: string; delay?: number }) {
  return (
    <motion.span
      className={`absolute flex items-center gap-1.5 whitespace-nowrap rounded-full border border-line/15 bg-base/90 px-3 py-1.5 text-[clamp(10px,2.3cqw,13px)] font-semibold text-fg shadow-sm backdrop-blur ${className}`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1, y: [0, -5, 0] }}
      transition={{ opacity: { delay }, scale: { delay }, y: { ...loop, duration: 4.5, delay } }}
    >
      {children}
    </motion.span>
  );
}

/* ------------------------------------------------------------ corporate gifts */

function GiftsScene({ hue }: { hue: [string, string] }) {
  const items = [
    { icon: Gift, t: "Gift card", x: "-34cqw" },
    { icon: Package, t: "Hamper", x: "-8cqw" },
    { icon: Smartphone, t: "Gadget", x: "18cqw" },
  ];
  return (
    <Stage hue={hue}>
      <div className="absolute left-1/2 top-[54%] h-0 w-0">
        {/* items rising */}
        {items.map((it, k) => (
          <motion.div
            key={it.t}
            className="absolute flex items-center gap-1.5 rounded-xl border border-line/10 bg-base px-3 py-2 text-[clamp(10px,2.4cqw,13px)] font-bold text-fg shadow-card"
            style={{ left: it.x, top: "-4cqw" }}
            animate={{ y: ["0cqw", "-24cqw", "-24cqw", "0cqw"], opacity: [0, 1, 1, 0], rotate: [0, k === 1 ? 0 : k ? 8 : -8, k === 1 ? 0 : k ? 8 : -8, 0] }}
            transition={{ duration: 4.8, times: [0, 0.35, 0.75, 1], repeat: Infinity, delay: k * 0.35, ease: "easeInOut" }}
          >
            <it.icon className="h-4 w-4" style={{ color: hue[0] }} /> {it.t}
          </motion.div>
        ))}
        {/* lid */}
        <motion.div
          className="absolute rounded-[1.6cqw] shadow-card"
          style={{ width: "40cqw", height: "8cqw", left: "-20cqw", top: "-6cqw", background: `linear-gradient(135deg, ${hue[1]}, ${hue[0]})`, transformOrigin: "10% 100%" }}
          animate={{ y: ["0cqw", "-6cqw", "-6cqw", "0cqw"], rotate: [0, -14, -14, 0] }}
          transition={{ duration: 4.8, times: [0, 0.25, 0.8, 1], repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="absolute left-1/2 top-0 h-full w-[5cqw] -translate-x-1/2 bg-white/70" />
        </motion.div>
        {/* box */}
        <div className="absolute overflow-hidden rounded-b-[2cqw] shadow-card" style={{ width: "36cqw", height: "26cqw", left: "-18cqw", top: "1cqw", background: `linear-gradient(160deg, ${hue[0]}, ${hue[1]})` }}>
          <span className="absolute left-1/2 top-0 h-full w-[5cqw] -translate-x-1/2 bg-white/70" />
          <span className="absolute inset-x-0 top-0 h-[3cqw] bg-black/10" />
        </div>
      </div>
      <Chip className="left-[5%] top-[46%]" delay={0.3}>
        <Sparkles className="h-3.5 w-3.5" style={{ color: hue[0] }} /> 500+ brands
      </Chip>
      <Chip className="right-[5%] top-[40%]" delay={0.5}>Bulk orders</Chip>
      <Chip className="bottom-[7%] left-[8%]" delay={0.7}>Your branding</Chip>
      <Chip className="bottom-[10%] right-[6%]" delay={0.9}>Pan-India delivery</Chip>
    </Stage>
  );
}

/* ------------------------------------------------------------ digital QR */

const QN = 21;
const QR = Array.from({ length: QN * QN }, (_, i) => {
  const x = i % QN;
  const y = Math.floor(i / QN);
  for (const [fx, fy] of [[0, 0], [QN - 7, 0], [0, QN - 7]]) {
    if (x >= fx && x < fx + 7 && y >= fy && y < fy + 7) {
      const dx = x - fx;
      const dy = y - fy;
      const ring = dx === 0 || dx === 6 || dy === 0 || dy === 6;
      const core = dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4;
      return ring || core;
    }
    if (x >= fx - 1 && x <= fx + 7 && y >= fy - 1 && y <= fy + 7) return false;
  }
  if (x === 6 || y === 6) return (x + y) % 2 === 0;
  const h = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
  return h - Math.floor(h) > 0.52;
});

function QrScene({ hue }: { hue: [string, string] }) {
  return (
    <Stage hue={hue}>
      {/* pack with QR */}
      <div className="absolute left-[10%] top-[16%] flex h-[66%] w-[38%] flex-col items-center justify-center rounded-[3cqw] border border-line/10 bg-base shadow-card">
        <span className="text-[clamp(9px,2cqw,12px)] font-bold uppercase tracking-[0.18em] text-fg/65">Scan & earn</span>
        <div className="relative mt-[3cqw] grid aspect-square w-[70%] grid-cols-[repeat(21,1fr)] rounded-lg bg-white p-[1.4cqw]">
          {QR.map((on, i) => (
            <span key={i} className={on ? "aspect-square bg-neutral-900" : "aspect-square"} />
          ))}
          <motion.span
            className="absolute inset-x-[4%] h-[3px] rounded-full"
            style={{ background: hue[1], boxShadow: `0 0 14px 3px ${hue[1]}` }}
            animate={{ top: ["8%", "90%", "8%"] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        <span className="mt-[2.5cqw] text-[clamp(9px,2cqw,12px)] font-semibold text-fg/70">Unique · one-time code</span>
      </div>
      {/* phone */}
      <motion.div
        className="absolute right-[10%] top-[10%] h-[80%] w-[34%] rounded-[5cqw] border-[1.2cqw] border-neutral-900 bg-base shadow-card"
        animate={{ y: [0, -6, 0] }}
        transition={{ ...loop, duration: 5 }}
      >
        <div className="flex h-full flex-col items-center justify-center gap-[2cqw] p-[2cqw] text-center">
          <motion.span
            className="grid h-[12cqw] w-[12cqw] place-items-center rounded-full text-white"
            style={{ background: `linear-gradient(135deg, ${hue[0]}, ${hue[1]})` }}
            animate={{ scale: [0.6, 1.08, 1, 1, 0.6], opacity: [0, 1, 1, 1, 0] }}
            transition={{ duration: 4, times: [0, 0.3, 0.4, 0.85, 1], repeat: Infinity }}
          >
            <Check className="h-[6cqw] w-[6cqw]" strokeWidth={3} />
          </motion.span>
          <motion.div animate={{ opacity: [0, 0, 1, 1, 0] }} transition={{ duration: 4, times: [0, 0.3, 0.45, 0.85, 1], repeat: Infinity }}>
            <p className="font-display text-[clamp(12px,3.4cqw,20px)] font-bold text-fg">Cashback sent</p>
            <p className="mt-0.5 text-[clamp(9px,2cqw,12px)] text-fg/70">Credited to your UPI</p>
          </motion.div>
        </div>
      </motion.div>
      {/* coin hop */}
      <motion.span
        className="absolute grid h-[8cqw] w-[8cqw] place-items-center rounded-full text-white shadow-card"
        style={{ background: hue[0], left: "44%", top: "44%" }}
        animate={{ x: ["0cqw", "14cqw"], y: ["0cqw", "-10cqw", "0cqw"], opacity: [0, 1, 0], scale: [0.6, 1, 0.6] }}
        transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 2.4, ease: "easeInOut" }}
      >
        <IndianRupee className="h-[4cqw] w-[4cqw]" />
      </motion.span>
      <Chip className="bottom-[5%] left-[8%]" delay={0.4}>
        <Zap className="h-3.5 w-3.5" style={{ color: hue[0] }} /> No app needed
      </Chip>
    </Stage>
  );
}

/* ------------------------------------------------------------ gift card API */

function ApiScene({ hue }: { hue: [string, string] }) {
  const lines = [
    ["POST", " /v1/giftcards/orders"],
    ["{", ""],
    ['  "sku"', ': "BRAND_1042",'],
    ['  "denomination"', ": 1000,"],
    ['  "deliver_to"', ': "email"'],
    ["}", ""],
  ];
  return (
    <Stage hue={hue}>
      <div className="absolute left-[6%] top-[9%] w-[64%] overflow-hidden rounded-[2.5cqw] border border-white/10 bg-[#0B1020] shadow-card">
        <div className="flex items-center gap-1.5 border-b border-white/10 px-[3cqw] py-[2cqw]">
          {["#F87171", "#FBBF24", "#34D399"].map((c) => (
            <span key={c} className="h-[1.8cqw] w-[1.8cqw] rounded-full" style={{ background: c }} />
          ))}
          <span className="ml-2 font-mono text-[clamp(8px,1.9cqw,11px)] text-white/40">request</span>
        </div>
        <div className="space-y-[0.8cqw] p-[3cqw] font-mono text-[clamp(9px,2.3cqw,13px)] leading-snug">
          {lines.map(([a, b], k) => (
            <motion.p key={k} className="whitespace-nowrap" animate={{ opacity: [0, 1, 1, 0] }} transition={{ duration: 6, times: [0, 0.08 + k * 0.05, 0.9, 1], repeat: Infinity }}>
              <span style={{ color: k === 0 ? hue[1] : "#93C5FD" }}>{a}</span>
              <span className="text-white/75">{b}</span>
            </motion.p>
          ))}
        </div>
      </div>
      <motion.div
        className="absolute bottom-[9%] right-[6%] w-[52%] rounded-[2.5cqw] border border-line/10 bg-base p-[3cqw] shadow-card"
        animate={{ opacity: [0, 0, 1, 1, 0], y: ["4cqw", "4cqw", "0cqw", "0cqw", "4cqw"] }}
        transition={{ duration: 6, times: [0, 0.4, 0.5, 0.9, 1], repeat: Infinity }}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[clamp(8px,1.9cqw,11px)] font-bold text-emerald-500">200 OK</span>
          <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[clamp(8px,1.8cqw,11px)] font-bold text-emerald-600">issued</span>
        </div>
        <div className="mt-[2cqw] rounded-[1.8cqw] p-[2.5cqw] text-white" style={{ background: `linear-gradient(135deg, ${hue[0]}, ${hue[1]})` }}>
          <p className="text-[clamp(8px,1.9cqw,11px)] font-semibold opacity-80">Gift card</p>
          <p className="mt-[1cqw] font-mono text-[clamp(10px,2.6cqw,15px)] font-bold tracking-widest">XXXX-XXXX-4821</p>
          <p className="mt-[1cqw] flex items-center gap-1 text-[clamp(8px,1.9cqw,11px)] opacity-80">
            <Mail className="h-3 w-3" /> Delivered by email
          </p>
        </div>
      </motion.div>
      <Chip className="right-[5%] top-[10%]" delay={0.6}>webhook: order.delivered</Chip>
      <Chip className="bottom-[8%] left-[6%]" delay={0.9}>Sandbox ready</Chip>
    </Stage>
  );
}

/* ------------------------------------------------------------ digital marketing */

function MarketingScene({ hue }: { hue: [string, string] }) {
  const bars = [28, 36, 33, 48, 46, 62, 70, 84];
  return (
    <Stage hue={hue}>
      <div className="absolute inset-x-[8%] bottom-[12%] top-[26%] rounded-[2.5cqw] border border-line/10 bg-base/90 p-[3cqw] shadow-card">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-[clamp(10px,2.4cqw,14px)] font-bold text-fg">
            <BarChart3 className="h-4 w-4" style={{ color: hue[0] }} /> Qualified leads
          </span>
          <span className="rounded-full px-2 py-0.5 text-[clamp(8px,1.9cqw,11px)] font-bold text-white" style={{ background: hue[0] }}>
            trending up
          </span>
        </div>
        <div className="mt-[3cqw] flex h-[70%] items-end gap-[2%]">
          {bars.map((h, k) => (
            <motion.span
              key={k}
              className="flex-1 rounded-t-[1cqw]"
              style={{ background: `linear-gradient(180deg, ${hue[0]}, ${hue[1]}55)` }}
              initial={{ height: "4%" }}
              animate={{ height: [`4%`, `${h}%`, `${h}%`, "4%"] }}
              transition={{ duration: 5, times: [0, 0.35, 0.85, 1], repeat: Infinity, delay: k * 0.07 }}
            />
          ))}
        </div>
      </div>
      {[
        { icon: Search, t: "SEO", c: "left-[6%] top-[8%]" },
        { icon: Megaphone, t: "Ads", c: "left-[30%] top-[12%]" },
        { icon: Users, t: "Social", c: "left-[52%] top-[7%]" },
        { icon: Mail, t: "Email", c: "right-[6%] top-[13%]" },
      ].map((x, k) => (
        <Chip key={x.t} className={x.c} delay={0.2 + k * 0.15}>
          <x.icon className="h-3.5 w-3.5" style={{ color: hue[0] }} /> {x.t}
        </Chip>
      ))}
    </Stage>
  );
}

/* ------------------------------------------------------------ software services */

function SoftwareScene({ hue }: { hue: [string, string] }) {
  const layers = [
    { icon: Smartphone, t: "Web & mobile apps", s: "Android · iOS · Web" },
    { icon: Code2, t: "APIs & integrations", s: "Payments · CRM · ERP" },
    { icon: Cloud, t: "Cloud & security", s: "Hosting · CI/CD · VAPT" },
  ];
  return (
    <Stage hue={hue}>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-[3.5cqw] px-[10%]">
        {layers.map((l, k) => (
          <motion.div
            key={l.t}
            className="relative flex w-full items-center gap-[3cqw] rounded-[2.5cqw] border border-line/10 bg-base/95 px-[4cqw] py-[3cqw] shadow-card"
            style={{ marginLeft: `${k * 6}%`, marginRight: `${(2 - k) * 6}%` }}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0, y: [0, -4, 0] }}
            transition={{ opacity: { delay: 0.2 + k * 0.15 }, x: { delay: 0.2 + k * 0.15, type: "spring" }, y: { ...loop, duration: 4 + k, delay: k * 0.4 } }}
          >
            <span className="grid h-[10cqw] w-[10cqw] shrink-0 place-items-center rounded-[2cqw] text-white" style={{ background: `linear-gradient(135deg, ${hue[0]}, ${hue[1]})` }}>
              <l.icon className="h-[5cqw] w-[5cqw]" />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[clamp(11px,2.9cqw,16px)] font-bold text-fg">{l.t}</span>
              <span className="block truncate text-[clamp(9px,2.2cqw,12px)] text-fg/70">{l.s}</span>
            </span>
            {k < 2 && (
              <motion.span
                className="absolute -bottom-[3.2cqw] left-[12cqw] h-[2.4cqw] w-[2.4cqw] rounded-full"
                style={{ background: hue[1], boxShadow: `0 0 10px ${hue[1]}` }}
                animate={{ y: [0, 10, 0], opacity: [0.2, 1, 0.2] }}
                transition={{ duration: 1.6, repeat: Infinity, delay: k * 0.4 }}
              />
            )}
          </motion.div>
        ))}
      </div>
    </Stage>
  );
}

export function ServiceVisual({ slug, hue }: { slug: string; hue: [string, string] }) {
  switch (slug) {
    case "corporate-gifts":
      return <GiftsScene hue={hue} />;
    case "digital-qr":
      return <QrScene hue={hue} />;
    case "gift-card-api":
      return <ApiScene hue={hue} />;
    case "digital-marketing":
      return <MarketingScene hue={hue} />;
    default:
      return <SoftwareScene hue={hue} />;
  }
}
