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
import { CATEGORIES, COMPANY_STATS } from "@/data/portfolio";
import { INDUSTRIES_FULL, productRef } from "@/data/industries";
import { CountUp, EASE, Reveal, SectionTag, Tilt, cn } from "../ui";
import { col } from "../shared";
import Logo from "../Logo";
import Scene3D from "./Scene3D";

/* ------------------------------------------------------------------ */
/* By the numbers - dark card with a horizon glow (Juspay-style)        */
/* ------------------------------------------------------------------ */
export function StatsBand() {
  return (
    <section className="relative px-4 py-16 sm:px-6 sm:py-24">
      <div className="bt-on-dark relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-white/10 bg-[#070B10] px-6 pb-14 pt-12 text-white shadow-[0_40px_120px_-40px_rgba(0,0,0,0.6)] sm:px-12 sm:pb-16 sm:pt-16">
        {/* grid + horizon */}
        <div
          className="pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_75%)]"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="pointer-events-none absolute left-1/2 top-[calc(100%-170px)] aspect-square w-[260%] -translate-x-1/2 sm:top-[calc(100%-210px)] sm:w-[170%] lg:w-[130%]">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.2, ease: EASE }}
            className="absolute inset-0 rounded-full"
          >
            <div className="absolute inset-0 rounded-full border-t-2 border-[#6E9BFF]/70 shadow-[0_-40px_140px_-10px_rgba(70,120,255,0.65)]" />
            <div className="absolute inset-0 rounded-full" style={{ background: "radial-gradient(60% 18% at 50% 0%, rgba(62,212,224,0.35), transparent 70%)" }} />
          </motion.div>
        </div>

        <div className="relative text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#6E9BFF]/30 bg-[#6E9BFF]/10 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#9DB9FF] sm:text-[11px]">
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            By the numbers
          </span>
        </div>
        <dl className="relative mt-10 grid grid-cols-2 gap-y-10 lg:grid-cols-4">
          {COMPANY_STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="px-2 text-center sm:px-6 lg:border-l lg:border-white/10 lg:first:border-l-0">
              <dt className="text-xs text-white/55 sm:text-sm">{s.label}</dt>
              <dd className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">
                {s.plain ? <span className="tabular-nums">{s.value}</span> : <CountUp end={s.value} suffix={s.suffix} className="tabular-nums" />}
              </dd>
              <dd className="mt-1 text-xs font-semibold text-[#8CF0B3] sm:text-sm">{s.word}</dd>
            </Reveal>
          ))}
        </dl>
        <Reveal delay={0.2} className="relative mt-24 text-center sm:mt-36">
          <p className="font-display text-2xl font-bold leading-tight tracking-tight sm:text-4xl">
            Where India&apos;s businesses <span className="bt-grad-text">reward, pay and grow</span>
          </p>
          <p className="mx-auto mt-3 max-w-md text-sm text-white/55">Trusted by 250+ enterprises across India since 2019.</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Product bento - every product family, each with its own 3D scene     */
/* ------------------------------------------------------------------ */
const BENTO_SPAN = [
  "lg:col-span-3", // loyalty
  "lg:col-span-3", // rewards
  "lg:col-span-2", // gifting
  "lg:col-span-2", // payments
  "lg:col-span-2", // apis
  "lg:col-span-2", // sales
  "lg:col-span-2", // supply chain
  "lg:col-span-2", // hr
  "lg:col-span-6", // development
];

export function PlatformOrbit() {
  return (
    <section id="platform" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <SectionTag index="01" label="One platform" />
          <Reveal>
            <h2 className="mt-5 font-display text-4xl font-bold leading-[1.06] tracking-[-0.025em] text-fg sm:text-6xl">
              Everything you need, <span className="bt-grad-text">in one place</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-fg/60 sm:text-base">
              Loyalty, rewards, gifting, payouts, APIs, business software and custom apps - built by one team, so everything talks to everything.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:gap-5">
          {CATEGORIES.map((c, i) => {
            const flagship = c.offerings[0];
            const wide = i === CATEGORIES.length - 1;
            const big = i < 2;
            return (
              <motion.a
                key={c.slug}
                href={`/platform/${c.slug}`}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease: EASE }}
                className={cn(
                  "group relative flex flex-col overflow-hidden rounded-[1.75rem] border p-6 transition duration-500 hover:-translate-y-1 sm:p-7",
                  BENTO_SPAN[i],
                  wide && "sm:col-span-2 lg:flex-row lg:items-center lg:gap-10"
                )}
                style={{
                  background: `linear-gradient(160deg, ${col(c.tone, 0.16)}, ${col(c.tone, 0.03)} 60%)`,
                  borderColor: col(c.tone, 0.2),
                }}
              >
                <div className={cn("relative z-10", wide && "lg:w-[42%]")}>
                  <div className="flex items-center justify-between">
                    <span className="grid h-10 w-10 place-items-center rounded-xl" style={{ background: col(c.tone, 0.16), color: col(c.tone) }}>
                      <c.icon className="h-5 w-5" />
                    </span>
                    <span className="font-display text-sm font-semibold text-fg/35">{c.index}</span>
                  </div>
                  <h3 className={cn("mt-5 font-display font-bold leading-tight tracking-tight text-fg", big || wide ? "text-2xl sm:text-[1.75rem]" : "text-xl")}>
                    {c.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg/60">{c.headline}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {c.offerings.slice(0, big || wide ? 4 : 3).map((o) => (
                      <span key={o.slug} className="rounded-full border border-line/10 bg-raise/60 px-2.5 py-1 text-[11px] font-medium text-fg/70">
                        {o.name}
                      </span>
                    ))}
                    {c.offerings.length > (big || wide ? 4 : 3) && (
                      <span className="rounded-full px-1.5 py-1 text-[11px] font-medium text-fg/45">+{c.offerings.length - (big || wide ? 4 : 3)} more</span>
                    )}
                  </div>
                </div>

                <div className={cn("relative mt-6 overflow-hidden rounded-2xl", big ? "h-52" : "h-40", wide && "lg:mt-0 lg:h-56 lg:flex-1")}>
                  <div className="absolute left-1/2 top-1/2 h-[144px] w-[260px] -translate-x-1/2 -translate-y-1/2" style={{ transform: `translate(-50%,-50%) scale(${big || wide ? 1.4 : 1.15})` }}>
                    <Scene3D slug={flagship.slug} tone={c.tone} bare />
                  </div>
                </div>

                <span className="absolute bottom-5 right-5 z-10 grid h-9 w-9 place-items-center rounded-full bg-fg text-base transition duration-300 group-hover:scale-110 group-hover:bg-volt group-hover:text-coal sm:bottom-6 sm:right-6">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Industries                                                            */
/* ------------------------------------------------------------------ */
export function Industries() {
  const [active, setActive] = useState(INDUSTRIES_FULL[0].slug);
  const ind = INDUSTRIES_FULL.find((x) => x.slug === active)!;
  const rail = useRef<HTMLDivElement>(null);
  return (
    <section className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTag index="04" label="Industries" />
        <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <h2 className="max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight text-fg sm:text-5xl">
              Every product works in <span className="bt-grad-text">every industry.</span>
            </h2>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-fg/60">
              Pick yours to see how loyalty, rewards, payouts, APIs and software come together for it.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <a href="/solutions" className="group inline-flex items-center gap-2 text-sm font-semibold text-fg/75 hover:text-fg">
              All {INDUSTRIES_FULL.length} industries <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-[300px_1fr]">
          {/* industry rail: horizontal chips on phones, list on desktop */}
          <div ref={rail} className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] lg:mx-0 lg:max-h-[560px] lg:flex-col lg:overflow-y-auto lg:px-0 lg:pb-0 lg:pr-2">
            {INDUSTRIES_FULL.map((x) => {
              const on = x.slug === active;
              return (
                <button
                  key={x.slug}
                  type="button"
                  onClick={(e) => {
                    setActive(x.slug);
                    if (window.innerWidth < 1024) e.currentTarget.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
                  }}
                  className={cn(
                    "flex shrink-0 items-center gap-2.5 rounded-2xl border px-3.5 py-2.5 text-left text-sm font-medium transition lg:w-full",
                    on ? "border-transparent text-fg shadow-sm" : "border-line/10 text-fg/60 hover:border-line/25 hover:text-fg"
                  )}
                  style={on ? { background: col(x.tone, 0.14), boxShadow: `inset 0 0 0 1px ${col(x.tone, 0.35)}` } : undefined}
                >
                  <x.icon className="h-4 w-4 shrink-0" style={{ color: on ? col(x.tone) : undefined }} />
                  <span className="whitespace-nowrap lg:whitespace-normal">{x.name}</span>
                </button>
              );
            })}
          </div>

          {/* active industry */}
          <AnimatePresence mode="wait">
            <motion.div
              key={ind.slug}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="overflow-hidden rounded-[1.75rem] border p-5 sm:p-8"
              style={{ background: `linear-gradient(160deg, ${col(ind.tone, 0.12)}, ${col(ind.tone, 0.02)} 60%)`, borderColor: col(ind.tone, 0.2) }}
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: col(ind.tone) }}>
                    {ind.group}
                  </p>
                  <h3 className="mt-2 max-w-xl font-display text-2xl font-bold leading-tight text-fg sm:text-[1.75rem]">{ind.headline}</h3>
                </div>
                <a href={`/solutions/${ind.slug}`} className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-fg px-4 py-2 text-sm font-semibold text-base transition hover:bg-volt hover:text-coal">
                  All {ind.plays.length} use cases <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {ind.audiences.map((a) => (
                  <span key={a} className="rounded-full border border-line/10 bg-raise/60 px-2.5 py-1 text-[11px] font-medium text-fg/70">
                    {a}
                  </span>
                ))}
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {ind.plays.slice(0, 6).map((p, i) => {
                  const ref = productRef(p.product)!;
                  return (
                    <motion.a
                      key={p.title}
                      href={ref.href}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.05 + i * 0.05 }}
                      className="group flex gap-3 rounded-2xl border border-line/10 bg-raise/80 p-4 transition hover:border-line/25"
                    >
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl" style={{ background: col(ref.cat.tone, 0.14), color: col(ref.cat.tone) }}>
                        <ref.offering.icon className="h-[18px] w-[18px]" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[15px] font-semibold leading-snug text-fg">{p.title}</span>
                        <span className="mt-1 block text-[13px] leading-relaxed text-fg/55">{p.desc}</span>
                        <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold" style={{ color: col(ref.cat.tone) }}>
                          {ref.offering.name} <ArrowRight className="h-3 w-3 transition group-hover:translate-x-0.5" />
                        </span>
                      </span>
                    </motion.a>
                  );
                })}
              </div>
            </motion.div>
          </AnimatePresence>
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
    <section className="bt-on-dark relative overflow-hidden bg-[#070B10] py-24 text-paper sm:py-32">
      <div className="pointer-events-none absolute inset-0 dot-grid-dark opacity-30" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionTag index="06" label="For developers" />
          <Reveal>
            <h2 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight text-paper sm:text-6xl">
              APIs your developers <span className="bt-grad-text">will enjoy.</span>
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
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0D1217] shadow-card">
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
