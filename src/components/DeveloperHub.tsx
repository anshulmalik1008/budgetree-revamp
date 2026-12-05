"use client";

/* Developers hub - shared by /developers/docs, /developers/api-reference and
   /developers/integration. Content is limited to what Budgetree actually
   offers (APIs from the platform catalogue, verified security controls).
   The code panel is illustrative; the full reference is shared at onboarding. */

import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Banknote,
  Boxes,
  Braces,
  CheckCircle2,
  Code2,
  FileCheck2,
  Fingerprint,
  KeyRound,
  Layers,
  LayoutTemplate,
  Lock,
  Receipt,
  RefreshCw,
  ScrollText,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
  Users,
  Webhook,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import { EASE, Reveal, cn } from "@/components/ui";
import { CATEGORIES, offeringHref } from "@/data/portfolio";
import { getDetails } from "@/data/portfolioDetails";
import { FaqList, SectionHead, SubNav } from "@/components/portfolio/PageKit";
import { CtaBand } from "@/components/PageBits";

type Focus = "docs" | "reference" | "integration";

const HERO: Record<Focus, { eyebrow: string; title: string; accent: string; desc: string }> = {
  docs: {
    eyebrow: "Developers · Documentation",
    title: "Build rewards, payouts and gifting",
    accent: "into your product.",
    desc: "REST APIs, an embeddable reward store and white-label portals - with sandbox access, webhooks and an engineer to help you go live.",
  },
  reference: {
    eyebrow: "Developers · API reference",
    title: "Every Budgetree API,",
    accent: "in one place.",
    desc: "Gift cards, travel, bill payments, gold & silver, merchandise, verification and payouts - what each API does and where to start.",
  },
  integration: {
    eyebrow: "Developers · Integration guide",
    title: "From sandbox to production,",
    accent: "step by step.",
    desc: "Choose how you integrate - API, SDK or white-label portal - and follow a clear path from first call to go-live.",
  },
};

const API_ICONS: Record<string, LucideIcon> = {
  "gift-card-api": Boxes,
  "travel-api": Sparkles,
  "gold-silver-api": Sparkles,
  "merchandise-api": Store,
  "bbps-api": Receipt,
  "verification-apis": Fingerprint,
};

const PATHS = [
  { icon: Braces, title: "REST APIs", desc: "Call Budgetree from your backend for catalogue, orders, payouts, bill payments and verification. JSON over HTTPS with webhooks for status updates.", best: "Fintech apps, HRMS, loyalty engines" },
  { icon: Smartphone, title: "Embedded SDK", desc: "Drop the reward store into your app or website so users browse and redeem without leaving your product.", best: "Apps that want redemption in-app" },
  { icon: LayoutTemplate, title: "White-label portal", desc: "A branded web portal or mobile app run on Budgetree's platform - the fastest path when you don't want to build the front end.", best: "Enterprises launching quickly" },
];

const STEPS = [
  { title: "Discover & scope", desc: "Share your use case. We map the APIs, catalogue and flows you need, and any compliance requirements." },
  { title: "Sandbox access", desc: "Get sandbox credentials and the API documentation for the products you've chosen." },
  { title: "Build & test", desc: "Integrate requests, handle webhooks and errors, and test end to end against sandbox data." },
  { title: "Review & go live", desc: "Security review and UAT, then switch to production keys with limits and monitoring in place." },
];

const SECURITY = [
  { icon: KeyRound, title: "Signed API requests", desc: "Every request is signed, with key rotation supported." },
  { icon: Users, title: "Maker-checker approvals", desc: "Payout batches can require a second approver before release." },
  { icon: Lock, title: "Per-client limits", desc: "Spend limits with automatic hold when a threshold is crossed." },
  { icon: FileCheck2, title: "Beneficiary whitelisting", desc: "Pay only verified, approved beneficiaries." },
  { icon: RefreshCw, title: "Auto-reconciliation", desc: "Every transaction matched and traceable, with a full audit trail." },
  { icon: ShieldCheck, title: "ISO/IEC 27001:2022", desc: "Certified information security management." },
];

const FAQS = [
  { q: "Is there a sandbox?", a: "Yes. Once your use case is scoped, you get sandbox credentials and documentation to test requests, webhooks and error handling before going live." },
  { q: "Where is the full API reference?", a: "The complete endpoint reference for each product is shared with sandbox access, so it always matches the version you integrate against." },
  { q: "Which payment rails do payouts use?", a: "Payouts run on UPI, IMPS and NEFT through Budgetree's connected-banking integrations with partner banks, paid from your own bank account." },
  { q: "Can we avoid building a front end?", a: "Yes. Use the embeddable reward store SDK or a white-label portal and app on Budgetree's platform." },
  { q: "Do you help during integration?", a: "Yes. A Budgetree engineer supports you from scoping to go-live. Write to sales@budgetree.in to get started." },
];

/* Illustrative request lifecycle shown in the hero */
const LINES: Array<{ t: string; c: string }> = [
  { t: "// 1. create a signed request", c: "text-white/35" },
  { t: "POST /payouts", c: "text-[#7DD3FC]" },
  { t: "x-signature: ••••••••", c: "text-white/55" },
  { t: '{ "mode": "UPI", "amount": 500 }', c: "text-white/80" },
  { t: "", c: "" },
  { t: "// 2. instant response", c: "text-white/35" },
  { t: '201  { "status": "processing" }', c: "text-[#86EFAC]" },
  { t: "", c: "" },
  { t: "// 3. webhook when it settles", c: "text-white/35" },
  { t: '{ "status": "success" }', c: "text-[#CDFB47]" },
];

function CodePanel() {
  const [n, setN] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setN((x) => (x >= LINES.length + 6 ? 0 : x + 1)), 450);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      <div className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-[radial-gradient(closest-side,rgba(37,99,235,.35),transparent)] blur-2xl" />
      <div className="relative overflow-hidden rounded-[1.6rem] border border-white/10 bg-[#0B1020]/95 shadow-2xl">
        <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
          {["#F87171", "#FBBF24", "#34D399"].map((c) => (
            <span key={c} className="h-2.5 w-2.5 rounded-full" style={{ background: c }} />
          ))}
          <span className="ml-3 font-mono text-[11px] text-white/40">illustrative · request lifecycle</span>
        </div>
        <div className="min-h-[300px] space-y-1.5 p-5 font-mono text-[12.5px] leading-relaxed sm:text-[13.5px]">
          {LINES.map((l, i) => (
            <motion.p key={i} className={cn("min-h-[1.2em] whitespace-pre-wrap break-all", l.c)} initial={false} animate={{ opacity: i < n ? 1 : 0, x: i < n ? 0 : -6 }} transition={{ duration: 0.25 }}>
              {l.t}
            </motion.p>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 border-t border-white/10 px-5 py-3">
          {["Signed", "Webhooks", "Sandbox", "Audit trail"].map((t) => (
            <span key={t} className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-white/65">
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function DeveloperHub({ focus }: { focus: Focus }) {
  const h = HERO[focus];
  const apis = CATEGORIES.find((c) => c.slug === "apis")!.offerings.filter((o) => !["flights-api", "bus-api", "train-api", "hotels-api", "holiday-packages-api", "experiences-api"].includes(o.slug));
  const travel = CATEGORIES.find((c) => c.slug === "apis")!.offerings.filter((o) => ["flights-api", "bus-api", "train-api", "hotels-api", "holiday-packages-api", "experiences-api"].includes(o.slug));
  const extra = [
    { slug: "payouts", cat: "payments", name: "Payout API", short: "Single, bulk and scheduled payouts over UPI, IMPS and NEFT", icon: Banknote },
    { slug: "reward-store", cat: "rewards", name: "Reward store SDK", short: "Embed a branded reward and redemption store in your app", icon: Smartphone },
  ];

  const sections = [
    { id: "apis", label: "APIs" },
    { id: "paths", label: "Integration paths" },
    { id: "steps", label: "Go-live steps" },
    { id: "security", label: "Security" },
    { id: "faq", label: "FAQ" },
  ];

  return (
    <main className="overflow-x-clip">
      {/* hero */}
      <section className="bt-on-dark relative overflow-hidden bg-[#070B10] pb-20 pt-32 text-white sm:pt-40">
        <div className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(255,255,255,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.5)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent)]" />
        <div className="pointer-events-none absolute -left-40 top-20 h-[460px] w-[460px] rounded-full bg-[#2563EB]/25 blur-3xl" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-[420px] w-[420px] rounded-full bg-[#0891B2]/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1fr]">
          <div className="min-w-0">
            <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE }} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-white/75">
              <Code2 className="h-3.5 w-3.5" /> {h.eyebrow}
            </motion.p>
            <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.08, ease: EASE }} className="mt-5 font-display text-[2.5rem] font-bold leading-[1.03] tracking-[-0.03em] sm:text-6xl">
              {h.title} <span className="bg-gradient-to-r from-[#7DD3FC] via-[#67E8F9] to-[#CDFB47] bg-clip-text text-transparent">{h.accent}</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.16, ease: EASE }} className="mt-6 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg">
              {h.desc}
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.24, ease: EASE }} className="mt-8 flex flex-wrap gap-3">
              <a href="/demo?interest=APIs" className="group inline-flex items-center gap-2 rounded-full bg-[#CDFB47] px-7 py-3.5 text-[15px] font-bold text-[#0B1611] transition hover:brightness-95">
                Get sandbox access <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a href="/contact?topic=sales&interest=APIs" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-[15px] font-semibold text-white transition hover:border-white/40">
                Talk to an engineer
              </a>
            </motion.div>
            <div className="mt-8 flex flex-wrap gap-2">
              {[
                ["Documentation", "/developers/docs", "docs"],
                ["API reference", "/developers/api-reference", "reference"],
                ["Integration guide", "/developers/integration", "integration"],
              ].map(([l, href, k]) => (
                <a key={k} href={href} className={cn("rounded-full px-4 py-1.5 text-[13px] font-semibold transition", focus === k ? "bg-white text-[#070B10]" : "border border-white/15 text-white/70 hover:text-white")}>
                  {l}
                </a>
              ))}
            </div>
          </div>
          <motion.div initial={{ opacity: 0, scale: 0.96, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.15, ease: EASE }} className="min-w-0">
            <CodePanel />
          </motion.div>
        </div>
      </section>

      <SubNav items={sections} tone="azure" />

      {/* APIs */}
      <section id="apis" className="bt-anchor py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHead eyebrow="API catalogue" title="APIs for every reward, payment and check." desc="Pick the ones you need - each links to the product page with use cases and FAQs." tone="azure" />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[...extra.map((e) => ({ href: offeringHref(e.cat, e.slug), name: e.name, short: e.short, icon: e.icon, caps: getDetails(e.slug).capabilities })), ...apis.map((o) => ({ href: offeringHref("apis", o.slug), name: o.name, short: o.short, icon: API_ICONS[o.slug] || Braces, caps: getDetails(o.slug).capabilities }))].map((a, i) => (
              <Reveal key={a.href} delay={(i % 3) * 0.06}>
                <a href={a.href} className="group flex h-full flex-col rounded-[1.5rem] border border-line/10 bg-raise p-6 transition duration-300 hover:-translate-y-1 hover:border-electric/40">
                  <div className="flex items-start justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-electric to-cyan text-white">
                      <a.icon className="h-5 w-5" />
                    </span>
                    <ArrowUpRight className="h-5 w-5 text-fg/65 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-electric" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-fg">{a.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-fg/60">{a.short}</p>
                  {focus === "reference" && a.caps && a.caps.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {a.caps.slice(0, 6).map((c) => (
                        <li key={c} className="rounded-full border border-line/10 bg-base/70 px-2.5 py-1 text-[11.5px] text-fg/65">
                          {c}
                        </li>
                      ))}
                    </ul>
                  )}
                </a>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="mt-6 rounded-[1.5rem] border border-line/10 bg-raise/70 p-6">
              <p className="text-sm font-bold text-fg">Travel APIs</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {travel.map((t) => (
                  <a key={t.slug} href={offeringHref("apis", t.slug)} className="inline-flex items-center gap-1.5 rounded-full border border-line/15 bg-base px-3.5 py-1.5 text-[13px] font-semibold text-fg/75 transition hover:border-electric/40 hover:text-fg">
                    {t.name} <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
              <p className="mt-3 text-xs text-fg/65">Hotels API covers stays across India. Flights and holidays include international options.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* paths */}
      <section id="paths" className="bt-anchor border-y border-line/10 bg-raise/40 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHead eyebrow="Integration paths" title="Three ways to integrate." desc="Start with the one that fits your team - you can combine them later." tone="azure" />
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {PATHS.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.07}>
                <div className="flex h-full flex-col rounded-[1.6rem] border border-line/10 bg-base p-7">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-fg text-[rgb(var(--c-base))]">
                    <p.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-xl font-bold text-fg">{p.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-fg/60">{p.desc}</p>
                  <p className="mt-5 border-t border-line/10 pt-4 text-xs font-semibold text-fg/70">
                    Best for: <span className="text-fg">{p.best}</span>
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* steps */}
      <section id="steps" className="bt-anchor py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHead eyebrow="Go-live steps" title="From first call to production." tone="azure" />
          <ol className="relative mt-12 grid gap-6 md:grid-cols-4">
            <span className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-electric via-cyan to-transparent md:block" aria-hidden />
            {STEPS.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08}>
                <li className="relative">
                  <span className="relative z-10 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-electric to-cyan font-display text-lg font-bold text-white shadow-card">{i + 1}</span>
                  <h3 className="mt-5 text-lg font-bold text-fg">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg/60">{s.desc}</p>
                </li>
              </Reveal>
            ))}
          </ol>
          {focus === "integration" && (
            <Reveal>
              <div className="mt-12 grid gap-4 rounded-[1.6rem] border border-line/10 bg-raise p-6 sm:grid-cols-2 sm:p-8">
                {[
                  ["Before you start", ["A scoped use case and the products you need", "A server-side environment to keep credentials secret", "A webhook URL that can receive status updates"]],
                  ["Before go-live", ["Error handling and retries tested in sandbox", "Webhook events verified end to end", "Limits, approvals and beneficiaries configured"]],
                ].map(([t, items]) => (
                  <div key={t as string}>
                    <p className="text-sm font-bold text-fg">{t as string}</p>
                    <ul className="mt-3 space-y-2">
                      {(items as string[]).map((x) => (
                        <li key={x} className="flex gap-2 text-sm text-fg/65">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-electric" /> {x}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* security */}
      <section id="security" className="bt-anchor bt-on-dark bg-[#070B10] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">
              <ShieldCheck className="h-3.5 w-3.5" /> Security
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-[1.1] tracking-[-0.02em] sm:text-[2.7rem]">Controls built in, not bolted on.</h2>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {SECURITY.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 0.06}>
                <div className="flex h-full gap-4 rounded-[1.4rem] border border-white/10 bg-white/[0.04] p-5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10 text-[#7DD3FC]">
                    <s.icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block font-bold">{s.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-white/60">{s.desc}</span>
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/55">
            <span className="flex items-center gap-2"><Webhook className="h-4 w-4" /> Real-time webhooks</span>
            <span className="flex items-center gap-2"><ScrollText className="h-4 w-4" /> Full audit trail</span>
            <span className="flex items-center gap-2"><Layers className="h-4 w-4" /> Sandbox & production environments</span>
          </div>
        </div>
      </section>

      {/* faq */}
      <section id="faq" className="bt-anchor py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <SectionHead eyebrow="FAQ" title="Developer questions." desc="Anything else? Write to sales@budgetree.in." tone="azure" />
          <FaqList items={FAQS} tone="azure" />
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
