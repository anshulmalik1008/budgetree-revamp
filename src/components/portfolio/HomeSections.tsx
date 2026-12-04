"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Braces,
  Copy,
  KeyRound,
  Landmark,
  ShieldCheck,
  Terminal,
  Webhook,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { CATEGORIES, COMPANY_STATS, INDUSTRIES } from "@/data/portfolio";
import { CountUp, EASE, Reveal, SectionTag, Tilt, cn } from "../ui";
import { col } from "../shared";
import Logo from "../Logo";

/* ------------------------------------------------------------------ */
/* Stats band - Juspay style, number + one-word attribute               */
/* ------------------------------------------------------------------ */
export function StatsBand() {
  return (
    <section className="relative border-y border-line/10 bg-raise/40">
      <div className="mx-auto grid max-w-7xl grid-cols-2 divide-line/10 px-4 sm:px-6 lg:grid-cols-4 lg:divide-x">
        {COMPANY_STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08} className="px-2 py-10 sm:px-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-acc">{s.word}</p>
            <p className="mt-2 font-display text-4xl font-bold tracking-tight text-fg sm:text-5xl">
              {s.plain ? (
                <span className="tabular-nums">{s.value}</span>
              ) : (
                <CountUp end={s.value} suffix={s.suffix} className="tabular-nums" />
              )}
            </p>
            <p className="mt-1 text-sm text-fg/55">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Platform orbit - "one platform" visual with all 8 product lines      */
/* ------------------------------------------------------------------ */
export function PlatformOrbit() {
  const ref = useRef<HTMLDivElement>(null);
  const inner = CATEGORIES.slice(0, 4);
  const outer = CATEGORIES.slice(4);

  return (
    <section ref={ref} className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <SectionTag index="01" label="One platform" />
          <Reveal>
            <h2 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight text-fg sm:text-6xl">
              Stop stitching vendors.{" "}
              <span className="font-serifit font-normal italic text-acc">Run it all on Budgetree.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-fg/65">
              Your loyalty program, the rewards catalogue, the payouts that settle it, the APIs your app needs and the software your sales team runs on - built by one team, so everything talks to everything.
            </p>
          </Reveal>
          <div className="mt-8 grid max-w-lg grid-cols-2 gap-3">
            {CATEGORIES.map((c, i) => (
              <Reveal key={c.slug} delay={0.04 * i}>
                <a
                  href={`/platform/${c.slug}`}
                  className="group flex items-center gap-2.5 rounded-xl border border-line/10 px-3 py-2.5 text-sm font-medium text-fg/80 transition hover:border-line/25 hover:bg-line/5 hover:text-fg"
                >
                  <c.icon className="h-4 w-4 shrink-0" style={{ color: col(c.tone) }} />
                  <span className="leading-tight">{c.name}</span>
                  <ArrowUpRight className="ml-auto h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" />
                </a>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[540px]">
          <div className="absolute inset-0 rounded-full glow-volt" />
          <div className="absolute inset-0">
            {/* rings */}
            <div className="absolute inset-[6%] rounded-full border border-dashed border-line/15" />
            <div className="absolute inset-[24%] rounded-full border border-line/10" />
            <Ring items={outer} radius={45} duration={70} />
            <Ring items={inner} radius={29} duration={48} reverse />
          </div>
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <motion.div
              animate={{ scale: [1, 1.04, 1] }}
              transition={{ duration: 3.2, repeat: Infinity }}
              className="relative"
            >
              <span className="absolute inset-0 -m-6 animate-pulse-ring rounded-full bg-acc/20" />
              <Logo className="relative scale-110" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Ring({
  items,
  radius,
  duration,
  reverse,
}: {
  items: typeof CATEGORIES;
  radius: number;
  duration: number;
  reverse?: boolean;
}) {
  return (
    <motion.div
      className="absolute inset-0"
      animate={{ rotate: reverse ? -360 : 360 }}
      transition={{ duration, repeat: Infinity, ease: "linear" }}
    >
      {items.map((c, i) => {
        const a = (i / items.length) * Math.PI * 2 + (reverse ? Math.PI / 4 : 0);
        const x = 50 + Math.cos(a) * radius;
        const y = 50 + Math.sin(a) * radius;
        return (
          <div key={c.slug} className="absolute" style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}>
            {/* counter-rotate so labels always stay upright */}
            <motion.a
              href={`/platform/${c.slug}`}
              className="block"
              animate={{ rotate: reverse ? 360 : -360 }}
              transition={{ duration, repeat: Infinity, ease: "linear" }}
            >
              <span className="flex items-center gap-2 whitespace-nowrap rounded-full border border-line/15 bg-raise p-1.5 text-xs font-semibold text-fg shadow-card transition hover:scale-110 hover:border-acc/50 sm:px-3 sm:py-2">
                <span className="grid h-6 w-6 place-items-center rounded-full" style={{ background: col(c.tone, 0.18), color: col(c.tone) }}>
                  <c.icon className="h-3.5 w-3.5" />
                </span>
                <span className="hidden sm:inline">{c.short}</span>
              </span>
            </motion.a>
          </div>
        );
      })}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Industries                                                            */
/* ------------------------------------------------------------------ */
export function Industries() {
  return (
    <section className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTag index="04" label="Industries" />
        <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <h2 className="max-w-2xl font-display text-4xl font-bold leading-[1.05] tracking-tight text-fg sm:text-5xl">
              Built for how <span className="font-serifit font-normal italic text-acc">your industry</span> sells.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <a href="/solutions" className="group inline-flex items-center gap-2 text-sm font-semibold text-fg/75 hover:text-fg">
              See all solutions <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((ind, i) => (
            <Reveal key={ind.name} delay={i * 0.06}>
              <Tilt max={6}>
                <a
                  href="/solutions"
                  className="group relative block h-full overflow-hidden rounded-3xl border border-line/10 bg-raise p-6 transition hover:border-acc/40"
                >
                  <span className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-0 transition duration-500 group-hover:opacity-100 glow-volt" />
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-acc/10 text-acc transition group-hover:scale-110 group-hover:bg-volt group-hover:text-coal">
                    <ind.icon className="h-5 w-5" />
                  </span>
                  <p className="mt-5 font-display text-xl font-semibold text-fg">{ind.name}</p>
                  <p className="mt-2 text-sm text-fg/60">{ind.desc}</p>
                  <ArrowUpRight className="absolute right-6 top-6 h-5 w-5 text-fg/30 transition group-hover:rotate-45 group-hover:text-acc" />
                </a>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Developers - "built for developers" with live code tabs              */
/* ------------------------------------------------------------------ */
const SNIPPETS: Record<string, string> = {
  cURL: `curl -X POST "$BT_BASE_URL/v1/payouts" \\
  -H "Authorization: Bearer $BT_KEY" \\
  -H "X-Signature: $SIGNATURE" \\
  -d '{
    "beneficiary": "ben_8XyQ2",
    "amount": 2500,
    "mode": "UPI",
    "purpose": "loyalty_cashback"
  }'`,
  "Node.js": `const res = await fetch(\`\${BT_BASE_URL}/v1/giftcards/orders\`, {
  method: "POST",
  headers: {
    Authorization: \`Bearer \${BT_KEY}\`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    brand: "AMAZON",
    amount: 1000,
    deliver_to: { phone: "+9198XXXXXX10" },
  }),
});

const order = await res.json(); // { status: "DELIVERED" }`,
  Python: `import requests

r = requests.post(
    f"{BT_BASE_URL}/v1/loyalty/credit",
    headers={"Authorization": f"Bearer {BT_KEY}"},
    json={
        "member_id": "RET-20931",
        "points": 450,
        "reason": "invoice INV-77821",
    },
)
print(r.json()["balance"])`,
};

export function DevSection() {
  const langs = Object.keys(SNIPPETS);
  const [lang, setLang] = useState(langs[0]);
  const [n, setN] = useState(0);
  const code = SNIPPETS[lang];

  useEffect(() => {
    setN(0);
    const id = window.setInterval(() => setN((v) => (v >= code.length ? v : v + 4)), 18);
    return () => window.clearInterval(id);
  }, [code]);

  const points = [
    { icon: Terminal, t: "Sandbox first", d: "Test every API with sample data before you sign." },
    { icon: KeyRound, t: "Signed requests", d: "Request signing with key rotation on every call." },
    { icon: Webhook, t: "Webhooks", d: "Real-time status for orders, payouts and points." },
    { icon: Braces, t: "SDKs & white-label", d: "Drop-in SDKs for apps, or hosted screens." },
  ];

  return (
    <section className="relative overflow-hidden bg-[#070C0A] py-24 text-paper sm:py-32">
      <div className="pointer-events-none absolute inset-0 dot-grid-dark opacity-30" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionTag index="06" label="For developers" />
          <Reveal>
            <h2 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight text-paper sm:text-6xl">
              APIs your developers <span className="font-serifit font-normal italic text-volt">will enjoy.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-lg text-paper/65">
              Gift cards, travel, gold and silver, bill payments, verification, loyalty and payouts - one auth, one set of conventions, one integration desk.
            </p>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {points.map((p, i) => (
              <Reveal key={p.t} delay={0.05 * i}>
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <p.icon className="h-5 w-5 text-volt" />
                  <p className="mt-3 text-sm font-semibold text-paper">{p.t}</p>
                  <p className="mt-1 text-xs text-paper/55">{p.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="/developers/docs" className="group inline-flex items-center gap-2 rounded-full bg-volt px-5 py-2.5 text-sm font-bold text-coal transition hover:bg-paper">
              Read the docs <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="/developers/api-reference" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-paper transition hover:border-volt hover:text-volt">
              API reference
            </a>
          </div>
        </div>

        <Reveal delay={0.1}>
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0C1512] shadow-card">
            <div className="flex items-center justify-between border-b border-white/10 px-4">
              <div className="flex">
                {langs.map((l) => (
                  <button
                    key={l}
                    onClick={() => setLang(l)}
                    className={cn("relative px-4 py-3 text-xs font-semibold transition", l === lang ? "text-paper" : "text-paper/45 hover:text-paper/75")}
                  >
                    {l}
                    {l === lang && <motion.span layoutId="dev-tab" className="absolute inset-x-2 bottom-0 h-0.5 rounded bg-volt" />}
                  </button>
                ))}
              </div>
              <button
                aria-label="Copy code"
                onClick={() => navigator.clipboard?.writeText(code)}
                className="rounded-md p-1.5 text-paper/50 transition hover:bg-white/10 hover:text-paper"
              >
                <Copy className="h-4 w-4" />
              </button>
            </div>
            <pre className="min-h-[300px] overflow-x-auto p-5 font-mono text-[12px] leading-6 text-paper/85">
              <code>{code.slice(0, n)}</code>
              <span className="ml-0.5 inline-block h-4 w-2 animate-pulse bg-volt align-middle" />
            </pre>
            <AnimatePresence>
              {n >= code.length && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2 border-t border-white/10 px-5 py-3 font-mono text-xs text-mint"
                >
                  <BadgeCheck className="h-4 w-4" /> 200 OK · request signed · webhook queued
                  <span className="ml-auto font-body text-[10px] text-paper/35">Illustrative - see API reference</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Trust & compliance band                                               */
/* ------------------------------------------------------------------ */
export function TrustBand() {
  const items = [
    { icon: ShieldCheck, t: "ISO/IEC 27001:2022", d: "Certified information security management" },
    { icon: Landmark, t: "FACE member", d: "Fintech Association for Consumer Empowerment, the RBI-recognised SRO" },
    { icon: BadgeCheck, t: "DPIIT recognised", d: "Recognised startup under Startup India" },
    { icon: KeyRound, t: "Bank-grade payouts", d: "Connected Banking with partner banks, maker-checker controls" },
  ];
  return (
    <section className="relative py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[2rem] border border-line/10 bg-raise p-8 sm:p-12">
          <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full glow-mint" />
          <div className="relative grid gap-10 lg:grid-cols-[1fr_2fr] lg:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-jade">Security & compliance</p>
              <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-fg sm:text-4xl">
                Trusted with money, data and reputations since 2019.
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {items.map((it, i) => (
                <motion.div
                  key={it.t}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.6, ease: EASE }}
                  className="flex gap-4 rounded-2xl border border-line/10 bg-base/50 p-4"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-jade/15 text-jade">
                    <it.icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-fg">{it.t}</span>
                    <span className="mt-0.5 block text-xs leading-snug text-fg/55">{it.d}</span>
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
