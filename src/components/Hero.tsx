"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Braces,
  Gift,
  QrCode,
  Send,
  Star,
  Trophy,
  Wallet,
  Workflow,
} from "lucide-react";
import { CountUp, EASE, Magnetic } from "./ui";

/* ------------------------------------------------------------------
   Homepage hero - Budgetree engine.
   Left: headline (same words as before for SEO), CTAs, live numbers and
   trust marks. Right: the "Budgetree engine" - a glowing core wired to six
   product nodes, with value pulses running along circuit lines.
   The engine is drawn on a fixed 560x560 canvas and scaled to fit, so it
   looks identical on phones, tablets, laptops and TVs.
------------------------------------------------------------------- */

const WORDS = ["loyalty.", "rewards.", "payouts.", "gifting.", "travel APIs.", "business apps.", "fintech apps."];

function WordRotator() {
  const [word, setWord] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setWord((w) => (w + 1) % WORDS.length), 2300);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative inline-block overflow-hidden pb-[0.12em] pr-2 align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={word}
          initial={{ y: "105%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-105%", opacity: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="bt-grad-text inline-block whitespace-nowrap"
        >
          {WORDS[word]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/* ---------------- Engine ---------------- */

type Node = {
  key: string;
  label: string;
  href: string;
  icon: typeof Gift;
  color: string; // css colour using theme vars
  side: "l" | "r";
  y: number; // centre y on the 560 canvas
  events: string[];
};

const NODES: Node[] = [
  { key: "loyalty", label: "Loyalty", href: "/platform/loyalty", icon: Trophy, color: "rgb(var(--c-acc))", side: "l", y: 92, events: ["+2,400 pts earned", "Gold tier unlocked", "Target achieved"] },
  { key: "qr", label: "QR Cashtoken", href: "/platform/rewards/qr-cashtoken", icon: QrCode, color: "rgb(var(--c-jade))", side: "l", y: 280, events: ["₹50 cashback", "QR batch printed", "₹100 to UPI"] },
  { key: "apis", label: "APIs", href: "/platform/apis", icon: Braces, color: "rgb(var(--c-cyan))", side: "l", y: 468, events: ["Flight booked", "PAN verified", "Gift card issued"] },
  { key: "rewards", label: "Rewards", href: "/platform/rewards", icon: Gift, color: "rgb(var(--c-violet))", side: "r", y: 92, events: ["Amazon ₹2,000", "Store is live", "Myntra ₹1,000"] },
  { key: "payouts", label: "Payouts", href: "/platform/payments/payouts", icon: Send, color: "rgb(var(--c-electric))", side: "r", y: 280, events: ["₹5,000 via UPI", "1,200 paid out", "IMPS settled"] },
  { key: "software", label: "Business Apps", href: "/platform/sales-distribution", icon: Workflow, color: "rgb(var(--c-honey))", side: "r", y: 468, events: ["Order synced", "Beat plan set", "Stock updated"] },
];

type Variant = "wide" | "tall";
type Placed = { n: Node; x: number; y: number; w: number; path: string };
const NODE_H = 62;

/* wide: core in the middle, three nodes each side (560 x 560) */
const WIDE = { w: 560, h: 560, cx: 280, cy: 280, core: 128, nodeW: 168 };
/* tall (phones): core on top, a trunk down the middle, nodes in two columns (360 x 500) */
const TALL = { w: 360, h: 500, cx: 180, cy: 74, core: 104, nodeW: 158 };

function layout(v: Variant): Placed[] {
  const r = 14;
  if (v === "wide") {
    const { cx, cy, core, nodeW } = WIDE;
    return NODES.map((n) => {
      const dir = n.side === "l" ? -1 : 1;
      const sx = cx + dir * (core / 2); // core edge
      const ex = cx + dir * 84; // elbow column
      const edgeX = n.side === "l" ? nodeW : WIDE.w - nodeW;
      const vy = n.y < cy ? -1 : 1;
      const path =
        n.y === cy
          ? `M${sx} ${cy} H${edgeX}`
          : `M${sx} ${cy} H${ex - dir * r} Q${ex} ${cy} ${ex} ${cy + vy * r} V${n.y - vy * r} Q${ex} ${n.y} ${ex + dir * r} ${n.y} H${edgeX}`;
      return { n, x: n.side === "l" ? 0 : WIDE.w - nodeW, y: n.y, w: nodeW, path };
    });
  }
  const { cx, cy, core, nodeW } = TALL;
  const rows = [196, 296, 396];
  const count = { l: 0, r: 0 };
  return NODES.map((n) => {
    const y = rows[count[n.side]++];
    const dir = n.side === "l" ? -1 : 1;
    const edgeX = n.side === "l" ? nodeW : TALL.w - nodeW;
    const path = `M${cx} ${cy + core / 2} V${y - r} Q${cx} ${y} ${cx + dir * r} ${y} H${edgeX}`;
    return { n, x: n.side === "l" ? 0 : TALL.w - nodeW, y, w: nodeW, path };
  });
}

function EngineCanvas({ variant }: { variant: Variant }) {
  const G = variant === "wide" ? WIDE : TALL;
  const placed = layout(variant);
  const reduce = useReducedMotion();
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setTick((v) => v + 1), 1400);
    return () => clearInterval(t);
  }, [reduce]);
  const lit = tick % NODES.length;

  return (
    <div className="relative" style={{ width: G.w, height: G.h }}>
      {/* circuit lines + pulses */}
      <svg className="absolute inset-0" viewBox={`0 0 ${G.w} ${G.h}`} width={G.w} height={G.h} fill="none" aria-hidden>
        <defs>
          <linearGradient id="bt-pulse" x1="0" x2="1">
            <stop offset="0" stopColor="rgb(var(--c-electric))" />
            <stop offset="0.5" stopColor="rgb(var(--c-cyan))" />
            <stop offset="1" stopColor="rgb(var(--c-acc))" />
          </linearGradient>
          <radialGradient id="bt-core-glow">
            <stop offset="0" stopColor="rgb(var(--c-cyan))" stopOpacity="0.35" />
            <stop offset="1" stopColor="rgb(var(--c-cyan))" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* faint background circuit grid */}
        {variant === "wide" &&
          [140, 420].map((x) => <path key={`v${x}`} d={`M${x} 30 V530`} stroke="rgb(var(--c-line) / 0.05)" strokeDasharray="2 6" />)}
        {variant === "wide" &&
          [186, 374].map((y) => <path key={`h${y}`} d={`M30 ${y} H530`} stroke="rgb(var(--c-line) / 0.05)" strokeDasharray="2 6" />)}
        <circle cx={G.cx} cy={G.cy} r={G.core * 1.3} fill="url(#bt-core-glow)" />
        <circle cx={G.cx} cy={G.cy} r={G.core * 0.92} stroke="rgb(var(--c-line) / 0.08)" strokeDasharray="3 7" />

        {placed.map(({ n, path: d }, i) => {
          return (
            <g key={n.key}>
              <path d={d} stroke="rgb(var(--c-line) / 0.14)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path
                d={d}
                pathLength={100}
                stroke="url(#bt-pulse)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={i % 2 ? "bt-pulse-in" : "bt-pulse-out"}
                style={{ animationDelay: `${i * 0.47}s` }}
              />
            </g>
          );
        })}
      </svg>

      {/* core */}
      <div className="absolute" style={{ width: G.core, height: G.core, left: G.cx - G.core / 2, top: G.cy - G.core / 2 }}>
        <span className="absolute inset-0 rounded-full border border-cyan/40" style={{ animation: reduce ? undefined : "bt-ripple 2.8s ease-out infinite" }} />
        <span className="absolute inset-0 rounded-full border border-electric/30" style={{ animation: reduce ? undefined : "bt-ripple 2.8s ease-out 1.4s infinite" }} />
        <span
          className="absolute -inset-[3px] rounded-full"
          style={{
            background: "conic-gradient(from 0deg, rgb(var(--c-electric)), rgb(var(--c-cyan)), rgb(var(--c-acc)), rgb(var(--c-violet)), rgb(var(--c-electric)))",
            animation: reduce ? undefined : "bt-spin 6s linear infinite",
          }}
        />
        <div className="absolute inset-[3px] grid place-items-center rounded-full bg-base shadow-[inset_0_0_40px_rgb(var(--c-cyan)/0.18)]">
          <div className="grid place-items-center gap-1.5">
            <span className="inline-flex rounded-lg bg-white px-2 py-1 shadow-md">
              <img src="/images/budgetree-logo.png" alt="" className="h-[14px] w-auto" draggable={false} />
            </span>
            <span className="text-[9.5px] font-semibold uppercase tracking-[0.22em] text-fg/70">Engine</span>
          </div>
        </div>
      </div>

      {/* product nodes */}
      {placed.map(({ n, x, y, w }, i) => {
        const Icon = n.icon;
        const on = lit === i;
        return (
          <motion.a
            key={n.key}
            href={n.href}
            initial={{ opacity: 0, x: n.side === "l" ? -24 : 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.5 + i * 0.08, ease: EASE }}
            className={`group absolute flex items-center rounded-2xl border bg-raise/85 ${variant === "tall" ? "gap-2 px-2" : "gap-2.5 px-2.5"} shadow-[0_12px_32px_-16px_rgba(0,0,0,0.45)] backdrop-blur-md transition-colors duration-500 hover:border-line/30`}
            style={{
              width: w,
              height: NODE_H,
              top: y - NODE_H / 2,
              left: x,
              borderColor: on ? n.color : "rgb(var(--c-line) / 0.1)",
            }}
          >
            <span
              className={`grid shrink-0 place-items-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${variant === "tall" ? "h-8 w-8" : "h-9 w-9"}`}
              style={{ background: `color-mix(in srgb, ${n.color} 18%, transparent)`, color: n.color }}
            >
              <Icon className="h-[18px] w-[18px]" />
            </span>
            <span className="min-w-0">
              <span className={`block truncate font-semibold leading-tight text-fg ${variant === "tall" ? "text-[12px]" : "text-[13px]"}`}>{n.label}</span>
              <span className="relative mt-0.5 block h-[15px] overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={`${n.key}-${Math.floor((tick + i) / NODES.length)}`}
                    initial={{ y: 12, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -12, opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="block truncate text-[11px] leading-[15px] text-fg/70"
                  >
                    {n.events[Math.floor((tick + i) / NODES.length) % n.events.length]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </span>
            <AnimatePresence>
              {on && (
                <motion.span
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full"
                  style={{ background: n.color, boxShadow: `0 0 12px ${n.color}` }}
                />
              )}
            </AnimatePresence>
          </motion.a>
        );
      })}
    </div>
  );
}

/** Picks the wide or tall engine for the space available and scales it to fit */
function Engine() {
  const ref = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ variant: "wide" as Variant, scale: 1 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const width = el.clientWidth;
      const variant: Variant = width < 500 ? "tall" : "wide";
      const G = variant === "wide" ? WIDE : TALL;
      setBox({ variant, scale: Math.min(variant === "tall" ? 1.15 : 1, width / G.w) });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const G = box.variant === "wide" ? WIDE : TALL;
  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[560px]" style={{ height: G.h * box.scale }}>
      <div className="absolute top-0 origin-top" style={{ left: "50%", width: G.w, marginLeft: -G.w / 2, transform: `scale(${box.scale})` }}>
        <EngineCanvas variant={box.variant} />
      </div>
    </div>
  );
}

/* ---------------- Live feed under the engine ---------------- */

type FeedItem = { id: number; icon: typeof Wallet; title: string; sub: string };
const POOL: Omit<FeedItem, "id">[] = [
  { icon: Wallet, title: "Payout sent · ₹5,000", sub: "Riya S. · UPI · just now" },
  { icon: Gift, title: "Gift card redeemed", sub: "Amazon ₹2,000 · Arjun M." },
  { icon: Star, title: "+2,400 pts earned", sub: "VyapaarX · Gold tier" },
  { icon: Wallet, title: "Bulk payout · 1,200 people", sub: "Festive incentives · done" },
  { icon: QrCode, title: "QR cashback · ₹50", sub: "Retailer scan · Indore" },
];

function LiveFeed() {
  const [n, setN] = useState(1);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setN((v) => v + 1), 2800);
    return () => clearInterval(t);
  }, [reduce]);
  const item = { ...POOL[n % POOL.length], id: n };
  const Icon = item.icon;
  return (
    <div className="pointer-events-none absolute -bottom-3 left-1/2 w-[min(300px,86%)] -translate-x-1/2 sm:-bottom-5">
      <AnimatePresence mode="popLayout">
        <motion.div
          key={item.id}
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.96 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="bt-grad-border flex items-center gap-3 rounded-2xl bg-raise/95 px-3.5 py-2.5 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.5)] backdrop-blur-md"
        >
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-acc/15 text-acc">
            <Icon className="h-4 w-4" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[13px] font-semibold text-fg">{item.title}</span>
            <span className="block truncate text-[11px] text-fg/70">{item.sub}</span>
          </span>
          <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-jade">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-jade" /> Live
          </span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ---------------- Trust marks ---------------- */

const TRUST = [
  { img: "/images/iso-27001-2022-badge.svg", title: "ISO/IEC 27001:2022", sub: "Certified" },
  { img: "/images/recognition/dpiit.webp", title: "DPIIT", sub: "Recognised" },
  { img: "/images/recognition/face-member.webp", title: "FACE", sub: "Member", round: true },
  { img: "/images/recognition/outlook-award.webp", title: "Outlook Business", sub: "Award winner", round: true },
];

const STATS = [
  { end: 250, suffix: "+", label: "Enterprises" },
  { end: 10, suffix: "M+", label: "Rewards delivered" },
  { end: 500, suffix: "+", label: "Gift card brands" },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-24 pt-28 sm:pt-32 lg:pb-32 lg:pt-36">
      {/* backdrop: circuit grid, aurora, horizon */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div
          className="absolute inset-0 opacity-[0.55] [mask-image:radial-gradient(ellipse_75%_65%_at_60%_40%,black,transparent)]"
          style={{
            backgroundImage:
              "linear-gradient(rgb(var(--c-line) / 0.06) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--c-line) / 0.06) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
        <div className="absolute -right-40 -top-48 h-[620px] w-[620px] animate-blob rounded-full opacity-60 blur-3xl" style={{ background: "radial-gradient(circle, rgb(var(--c-electric) / 0.32), transparent 65%)" }} />
        <div className="absolute -left-52 top-1/4 h-[520px] w-[520px] animate-blob rounded-full opacity-60 blur-3xl" style={{ background: "radial-gradient(circle, rgb(var(--c-acc) / 0.22), transparent 65%)", animationDelay: "-6s" }} />
        <div className="absolute right-1/4 top-1/2 h-[420px] w-[420px] animate-blob rounded-full opacity-50 blur-3xl" style={{ background: "radial-gradient(circle, rgb(var(--c-violet) / 0.22), transparent 65%)", animationDelay: "-11s" }} />
        {/* horizon arc */}
        <div className="absolute -bottom-[78%] left-1/2 aspect-square w-[180%] -translate-x-1/2 rounded-full sm:-bottom-[110%] sm:w-[140%] lg:-bottom-[150%] lg:w-[120%]">
          <div className="absolute inset-0 rounded-full border-t border-cyan/40 shadow-[0_-30px_120px_-20px_rgb(var(--c-electric)/0.55)]" />
          <div className="absolute inset-0 rounded-full [mask-image:linear-gradient(to_bottom,black,transparent_12%)]" style={{ background: "linear-gradient(180deg, rgb(var(--c-electric) / 0.10), transparent 30%)" }} />
        </div>
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:gap-6">
        {/* ---------- copy ---------- */}
        <div className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="bt-grad-border inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-raise/60 px-3 py-1.5 text-[9.5px] font-semibold uppercase tracking-[0.1em] text-fg/80 backdrop-blur min-[400px]:text-[10.5px] sm:px-4 sm:text-xs sm:tracking-[0.18em]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute h-full w-full animate-pulse-ring rounded-full bg-cyan" />
              <span className="h-2 w-2 rounded-full bg-cyan" />
            </span>
            Loyalty · Rewards · Payouts · APIs · Software
          </motion.div>

          <h1 className="mt-6 font-display text-[clamp(2.3rem,5.4vw,4.5rem)] font-bold leading-[1.05] tracking-[-0.025em] text-fg">
            <span className="sr-only">
              One platform for loyalty, rewards, payouts, gifting, APIs, business software and fintech apps for Indian businesses
            </span>
            <span aria-hidden>
              {["One", "platform", "for"].map((w, i) => (
                <span key={w} className="inline-block overflow-hidden pb-1 pr-[0.25em]">
                  <motion.span className="inline-block" initial={{ y: "112%" }} animate={{ y: 0 }} transition={{ duration: 0.85, delay: 0.1 + i * 0.08, ease: EASE }}>
                    {w}
                  </motion.span>
                </span>
              ))}
              <br />
              <WordRotator />
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55, ease: EASE }}
            className="mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-fg/65 sm:text-lg lg:mx-0"
          >
            Loyalty programs, reward stores, corporate gifting, payouts, bill payments, ready-built APIs, business software and custom fintech apps - everything Indian businesses need to engage and pay their dealers, retailers, employees and customers.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.68, ease: EASE }}
            className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start"
          >
            <Magnetic>
              <a
                href="/demo"
                className="group relative flex items-center gap-2.5 overflow-hidden rounded-full bg-volt px-7 py-4 font-display text-[15px] font-bold text-coal shadow-[0_10px_40px_-10px_rgba(205,251,71,0.6)] transition-transform hover:scale-[1.02]"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <span className="relative">Book Instant Demo</span>
                <ArrowRight className="relative h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="/platform"
                className="bt-grad-border group flex items-center gap-2 rounded-full bg-raise/50 px-6 py-4 font-display text-[15px] font-semibold text-fg backdrop-blur transition hover:bg-raise"
              >
                Explore products
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Magnetic>
          </motion.div>

          {/* live numbers */}
          <motion.dl
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8, ease: EASE }}
            className="mx-auto mt-10 grid max-w-md grid-cols-3 divide-x divide-line/10 lg:mx-0"
          >
            {STATS.map((s) => (
              <div key={s.label} className="px-3 first:pl-0 last:pr-0 sm:px-5">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-2xl font-bold tracking-tight text-fg sm:text-3xl">
                  <CountUp end={s.end} suffix={s.suffix} />
                </dd>
                <dd className="mt-1 text-[11px] leading-tight text-fg/65 sm:text-xs">{s.label}</dd>
              </div>
            ))}
          </motion.dl>

          {/* trust marks */}
          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-2 lg:justify-start"
          >
            {TRUST.map((t) => (
              <li key={t.title} className="flex items-center gap-2 rounded-full border border-line/10 bg-raise/50 py-1 pl-1 pr-3 backdrop-blur">
                <span className={`grid h-7 shrink-0 place-items-center overflow-hidden bg-white ${t.round ? "w-7 rounded-full" : "w-10 rounded-full px-1"}`}>
                  <img src={t.img} alt="" className="h-full w-full object-contain" draggable={false} />
                </span>
                <span className="text-[11px] leading-tight">
                  <span className="block font-semibold text-fg/85">{t.title}</span>
                  <span className="block text-fg/65">{t.sub}</span>
                </span>
              </li>
            ))}
          </motion.ul>
        </div>

        {/* ---------- engine ---------- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.25, ease: EASE }}
          className="relative mx-auto w-full max-w-[560px]"
        >
          <Engine />
          <LiveFeed />
        </motion.div>
      </div>
    </section>
  );
}
