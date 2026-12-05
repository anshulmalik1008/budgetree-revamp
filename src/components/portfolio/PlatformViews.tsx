"use client";

import BrandShowcase from "@/components/BrandShowcase";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, BadgeCheck, Building2, Check, ChevronRight, Landmark, Layers, LineChart, ShieldCheck, Zap } from "lucide-react";

const FEATURE_ICONS = [Layers, Zap, ShieldCheck, LineChart];
import { useRef } from "react";
import { CATEGORIES, getCategory, getOffering, offeringHref } from "@/data/portfolio";
import { EASE, Magnetic, Reveal, Tilt, cn } from "../ui";
import { col } from "../shared";
import { CtaBand } from "../PageBits";
import CategoryVisual from "./CategoryVisual";
import { CATEGORY_FAQS, PROGRAM_TYPES, getDetails } from "@/data/portfolioDetails";
import { INDUSTRIES_FULL } from "@/data/industries";
import { CapabilityCloud, FaqList, LeadForm, SectionHead, StatsRow, Stepper, SubNav, UseCaseCards } from "./PageKit";
import { ScreenGallery, screensFor } from "./ProductScreens";
import Scene3D from "./Scene3D";
import { ALL_OFFERINGS } from "@/data/portfolio";
import { bright } from "../shared";

const DELIVERED: Record<string, string[]> = {
  loyalty: ["Admin console", "Branded member app", "WhatsApp & web", "SDK for your app"],
  rewards: ["Campaign console", "Email, SMS & WhatsApp", "Claim links & QR", "API & SDK"],
  payments: ["Payout console", "Bulk file upload", "REST API", "Webhooks"],
  apis: ["REST APIs", "Sandbox", "Webhooks", "SDKs"],
  "sales-distribution": ["Manager dashboard", "Android field app", "Works offline", "ERP & DMS sync"],
  "supply-chain": ["Operations dashboard", "RF & Android handhelds", "ERP sync", "Live reports"],
  hr: ["HR console", "Employee app", "Email & WhatsApp", "Payroll via Payouts"],
  gifting: ["Curated catalogue", "Branded packaging", "Pan-India delivery", "One GST invoice"],
  development: ["Android & iOS", "Web & admin panel", "Indian cloud hosting", "VAPT on request"],
};

const CONNECTS: Record<string, string[]> = {
  loyalty: ["reward-store", "qr-cashtoken", "payouts", "verification-apis"],
  rewards: ["gift-card-api", "payouts", "customer-loyalty", "hrms"],
  payments: ["verification-apis", "qr-cashtoken", "payroll", "bill-payments"],
  apis: ["reward-store", "fintech-app", "payouts", "customer-loyalty"],
  "sales-distribution": ["channel-loyalty", "payouts", "inventory-management", "order-management"],
  "supply-chain": ["sales-force-automation", "channel-loyalty", "order-management", "erp"],
  hr: ["rewardx", "payouts", "reward-store", "corporate-gifting"],
  gifting: ["supergift", "self-serve-portal", "employee-rewards", "rewardx"],
  development: ["bill-payments", "travel-api", "gift-card-api", "payouts"],
};

/* ---------------- shared bits ---------------- */

function Crumbs({ items }: { items: Array<{ label: string; href?: string }> }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-fg/50">
      {items.map((it, i) => (
        <span key={it.label} className="flex items-center gap-1.5">
          {it.href ? (
            <a href={it.href} className="transition hover:text-fg">
              {it.label}
            </a>
          ) : (
            <span className="text-fg/80">{it.label}</span>
          )}
          {i < items.length - 1 && <ChevronRight className="h-3 w-3" />}
        </span>
      ))}
    </nav>
  );
}

function WordsIn({ text, className }: { text: string; className?: string }) {
  return (
    <span className={className}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-1 align-top">
          <motion.span
            className="inline-block"
            initial={{ y: "105%" }}
            animate={{ y: 0 }}
            transition={{ delay: 0.05 + i * 0.045, duration: 0.7, ease: EASE }}
          >
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </span>
  );
}

function HeroCtas() {
  return (
    <div className="mt-8 flex flex-wrap items-center gap-3">
      <Magnetic>
        <a
          href="/demo"
          className="group inline-flex items-center gap-2 rounded-full bg-volt px-6 py-3 text-sm font-bold text-coal shadow-glow transition hover:bg-paper"
        >
          Book a demo <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </a>
      </Magnetic>
      <a
        href="/contact"
        className="inline-flex items-center gap-2 rounded-full border border-line/20 px-6 py-3 text-sm font-semibold text-fg transition hover:border-acc/60 hover:bg-line/5"
      >
        Talk to sales
      </a>
    </div>
  );
}

/* ---------------- /platform ---------------- */

export function PlatformIndex() {
  return (
    <main className="relative overflow-hidden pb-10 pt-36">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[600px] dot-grid opacity-90 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="pointer-events-none absolute -right-40 top-10 h-[520px] w-[520px] rounded-full glow-volt" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <Crumbs items={[{ label: "Home", href: "/" }, { label: "Products" }]} />
        <h1 className="mt-6 max-w-4xl font-display text-5xl font-bold leading-[1.02] tracking-tight text-fg sm:text-7xl">
          <WordsIn text="Everything your business needs to" />
          <WordsIn text="reward, pay and grow." className="bt-grad-text" />
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-6 max-w-2xl text-lg text-fg/65"
        >
          Loyalty, rewards, payments, APIs, custom apps, business software, HR and gifting. Nine product lines from one team, built to work alone or together.
        </motion.p>

        <div className="mt-16 space-y-6">
          {CATEGORIES.map((c, ci) => (
            <Reveal key={c.slug}>
              <div className="group relative overflow-hidden rounded-[2rem] border border-line/10 bg-raise/70 p-6 sm:p-10">
                <div
                  className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-60 transition duration-700 group-hover:scale-125"
                  style={{ background: `radial-gradient(circle, ${col(c.tone, 0.2)} 0%, transparent 70%)` }}
                />
                <div className="relative grid gap-8 lg:grid-cols-[340px_1fr]">
                  <div>
                    <span className="font-display text-sm font-semibold" style={{ color: col(c.tone) }}>
                      {c.index}
                    </span>
                    <div className="mt-3 flex items-center gap-3">
                      <span className="grid h-11 w-11 place-items-center rounded-2xl" style={{ background: col(c.tone, 0.15), color: col(c.tone) }}>
                        <c.icon className="h-5 w-5" />
                      </span>
                      <h2 className="font-display text-2xl font-bold text-fg sm:text-3xl">{c.name}</h2>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-fg/60">{c.desc}</p>
                    <a
                      href={`/platform/${c.slug}`}
                      className="group/btn mt-5 inline-flex items-center gap-2 text-sm font-bold"
                      style={{ color: col(c.tone) }}
                    >
                      Explore {c.name}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                    </a>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
                    {c.offerings.map((o, i) => (
                      <motion.a
                        key={o.slug}
                        href={offeringHref(c.slug, o.slug)}
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.04 * i + ci * 0.01, duration: 0.45 }}
                        className="group/o flex flex-col rounded-2xl border border-line/10 bg-base/50 p-4 transition hover:-translate-y-1 hover:border-line/25 hover:shadow-card"
                      >
                        <span className="flex items-center justify-between">
                          <o.icon className="h-5 w-5" style={{ color: col(c.tone) }} />
                          <ArrowUpRight className="h-4 w-4 text-fg/25 transition group-hover/o:rotate-45 group-hover/o:text-fg" />
                        </span>
                        <span className="mt-4 text-sm font-semibold text-fg">{o.name}</span>
                        <span className="mt-1 text-xs leading-snug text-fg/55">{o.short}</span>
                      </motion.a>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <CtaBand />
    </main>
  );
}

/* ---------------- /platform/[category] ---------------- */

export function CategoryView({ slug }: { slug: string }) {
  const c = getCategory(slug)!;
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const others = CATEGORIES.filter((x) => x.slug !== c.slug);

  return (
    <main className="relative overflow-x-clip">
      <section ref={ref} className="relative pb-20 pt-36">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[700px] dot-grid opacity-90 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div
          className="pointer-events-none absolute -right-40 -top-20 h-[620px] w-[620px] rounded-full"
          style={{ background: `radial-gradient(circle, ${col(c.tone, 0.2)} 0%, transparent 70%)` }}
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr]">
          <div className="min-w-0">
            <Crumbs items={[{ label: "Home", href: "/" }, { label: "Products", href: "/platform" }, { label: c.name }]} />
            <span
              className="mt-6 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] sm:text-[11px]"
              style={{ color: col(c.tone), background: col(c.tone, 0.1), borderColor: col(c.tone, 0.25) }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              {c.index} · {c.eyebrow}
            </span>
            <h1 className="mt-4 font-display text-4xl font-bold leading-[1.04] tracking-tight text-fg sm:text-6xl">
              <WordsIn text={c.headline} />
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-fg/65"
            >
              {c.desc}
            </motion.p>
            <HeroCtas />
          </div>
          <motion.div style={{ y }} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.25, duration: 0.8, ease: EASE }}>
            <CategoryVisual slug={c.slug} />
          </motion.div>
        </div>
      </section>

      <section className="relative py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <h2 className="font-display text-3xl font-bold text-fg sm:text-4xl">
              {c.offerings.length} ways to {c.job.charAt(0).toLowerCase() + c.job.slice(1)}
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {c.offerings.map((o, i) => (
              <Reveal key={o.slug} delay={i * 0.06}>
                <Tilt max={5} className="h-full">
                  <a
                    href={offeringHref(c.slug, o.slug)}
                    className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line/10 bg-raise p-2 transition hover:border-line/25"
                  >
                    {/* 3D scene of the product */}
                    <div
                      className="relative h-40 overflow-hidden rounded-[1.35rem]"
                      style={{ background: `linear-gradient(160deg, ${col(c.tone, 0.18)}, ${col(c.tone, 0.04)} 70%)` }}
                    >
                      <div className="absolute left-1/2 top-1/2 h-[144px] w-[260px]" style={{ transform: "translate(-50%,-50%) scale(1.05)" }}>
                        <Scene3D slug={o.slug} tone={c.tone} bare />
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col p-5 pt-6">
                    <div className="relative flex items-center justify-between">
                      <span className="grid h-10 w-10 place-items-center rounded-xl transition group-hover:scale-110" style={{ background: col(c.tone, 0.15), color: col(c.tone) }}>
                        <o.icon className="h-5 w-5" />
                      </span>
                      {o.tag && <span className="rounded-full bg-volt px-2.5 py-1 text-[10px] font-bold uppercase text-coal">{o.tag}</span>}
                    </div>
                    <h3 className="relative mt-4 font-display text-xl font-semibold text-fg">{o.name}</h3>
                    {o.poweredBy && o.poweredBy !== o.name && <p className="relative mt-1 text-[11px] font-semibold uppercase tracking-wider text-fg/40">Powered by {o.poweredBy}</p>}
                    <p className="relative mt-3 flex-1 text-sm leading-relaxed text-fg/60">{o.desc}</p>
                    <span className="relative mt-6 inline-flex items-center gap-1.5 text-sm font-bold" style={{ color: col(c.tone) }}>
                      Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                    </div>
                  </a>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {c.slug === "loyalty" && (
        <section className="border-y border-line/10 bg-raise/40 py-12">
          <p className="text-center text-sm font-semibold text-fg/50">25 program types we run for brands</p>
          <div className="mt-5">
            <ProgramMarquee />
          </div>
        </section>
      )}

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHead eyebrow="How we launch" title="Designed with you, launched in days" tone={c.tone} />
          <div className="mt-14">
            <Stepper
              tone={c.tone}
              steps={[
                { title: "Program design", desc: "Goals, offers by audience and region, and the right redemption model - signed off with you." },
                { title: "Build & configure", desc: "Onboarding, branding, rules and integrations set up by our team." },
                { title: "Quality checks", desc: "Security, data protocols and end-to-end testing before anything goes out." },
                { title: "Launch & report", desc: "Go live with ongoing support, upgrades and regular reporting." },
              ]}
            />
          </div>
          <div className="mt-16">
            <Reveal>
              <p className="mb-4 text-sm font-semibold text-fg/50">Industries we serve</p>
            </Reveal>
            <div className="flex flex-wrap gap-2">
              {INDUSTRIES_FULL.filter((ind) => ind.plays.some((p) => c.offerings.some((o) => o.slug === p.product))).map((ind) => (
                <a key={ind.slug} href={`/solutions/${ind.slug}`} className="inline-flex items-center gap-1.5 rounded-full border border-line/15 bg-raise px-3 py-1.5 text-sm text-fg/75 transition hover:border-line/30 hover:text-fg">
                  <ind.icon className="h-3.5 w-3.5" style={{ color: col(ind.tone) }} /> {ind.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {(c.slug === "gifting" || c.slug === "rewards") && (
        <section className="border-y border-line/10 bg-raise/40 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <BrandShowcase />
          </div>
        </section>
      )}

      {(CATEGORY_FAQS[c.slug] ?? []).length > 0 && (
        <section className="py-16">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.6fr]">
            <SectionHead eyebrow="FAQs" title="Questions, answered" desc="Anything else? Our team is a message away." tone={c.tone} />
            <FaqList items={CATEGORY_FAQS[c.slug]} tone={c.tone} />
          </div>
        </section>
      )}

      <section className="pb-12 pt-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <LeadForm product={c.name} tone={c.tone} />
          </Reveal>
        </div>
      </section>

      <OtherCategories items={others} />
    </main>
  );
}

function OtherCategories({ items }: { items: typeof CATEGORIES }) {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-fg/45">Works even better with</p>
        </Reveal>
        <div className="mt-5 flex flex-wrap gap-2">
          {items.map((x, i) => (
            <motion.a
              key={x.slug}
              href={`/platform/${x.slug}`}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="group inline-flex items-center gap-2 rounded-full border border-line/15 bg-raise px-4 py-2.5 text-sm font-semibold text-fg/80 transition hover:border-line/30 hover:text-fg"
            >
              <x.icon className="h-4 w-4" style={{ color: col(x.tone) }} />
              {x.name}
              <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:rotate-45" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- /platform/[category]/[slug] ---------------- */

function TrustRow() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.8 }}
      className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-fg/50"
    >
      {[
        { icon: ShieldCheck, t: "ISO/IEC 27001:2022" },
        { icon: Landmark, t: "FACE member" },
        { icon: BadgeCheck, t: "DPIIT recognised" },
        { icon: Building2, t: "250+ enterprises" },
      ].map((b) => (
        <span key={b.t} className="inline-flex items-center gap-1.5">
          <b.icon className="h-3.5 w-3.5 text-jade" /> {b.t}
        </span>
      ))}
    </motion.div>
  );
}

function ProgramMarquee() {
  const row = [...PROGRAM_TYPES, ...PROGRAM_TYPES];
  return (
    <div className="relative overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div className="flex w-max animate-marquee-slow gap-3 hover:[animation-play-state:paused]">
        {row.map((p, i) => (
          <span key={i} className="whitespace-nowrap rounded-full border border-line/15 bg-raise px-4 py-2 text-sm font-medium text-fg/75">
            {p}
          </span>
        ))}
      </div>
    </div>
  );
}

export function OfferingView({ category, slug }: { category: string; slug: string }) {
  const { category: c, offering: o } = getOffering(category, slug)!;
  const d = getDetails(o.slug);
  const faqs = d.faqs?.length ? d.faqs : CATEGORY_FAQS[c.slug] ?? [];
  const siblings = c.offerings.filter((x) => x.slug !== o.slug);
  const tone = c.tone;
  const screens = screensFor(c, o, d);
  const connects = (CONNECTS[c.slug] ?? [])
    .filter((x) => x !== o.slug)
    .map((slug) => ALL_OFFERINGS.find((x) => x.slug === slug))
    .filter(Boolean)
    .slice(0, 4) as typeof ALL_OFFERINGS;

  const nav = [
    { id: "overview", label: "Overview" },
    { id: "screens", label: "Screens" },
    { id: "features", label: "Features" },
    ...(d.useCases?.length ? [{ id: "use-cases", label: "Use cases" }] : []),
    { id: "how-it-works", label: "How it works" },
    ...(faqs.length ? [{ id: "faq", label: "FAQs" }] : []),
    { id: "contact", label: "Talk to us" },
  ];

  return (
    <main className="relative overflow-x-clip">
      {/* HERO */}
      <section className="relative overflow-hidden pb-16 pt-32 sm:pt-36">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[700px] dot-grid opacity-90 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <motion.div
          className="pointer-events-none absolute -left-40 top-0 h-[560px] w-[560px] rounded-full"
          style={{ background: `radial-gradient(circle, ${col(tone, 0.18)} 0%, transparent 70%)` }}
          animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr]">
          <div className="min-w-0">
            <Crumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Products", href: "/platform" },
                { label: c.name, href: `/platform/${c.slug}` },
                { label: o.name },
              ]}
            />
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-line/15 bg-raise px-3 py-1.5 text-xs font-semibold text-fg/75">
                <o.icon className="h-3.5 w-3.5" style={{ color: col(tone) }} /> {o.name}
              </span>
              {o.poweredBy && o.poweredBy !== o.name && (
                <span className="rounded-full px-3 py-1.5 text-xs font-semibold" style={{ background: col(tone, 0.12), color: col(tone) }}>
                  Powered by {o.poweredBy}
                </span>
              )}
              {o.tag && <span className="rounded-full bg-volt px-3 py-1.5 text-xs font-bold text-coal">{o.tag}</span>}
            </motion.div>
            <h1 className="mt-5 text-4xl font-bold leading-[1.08] tracking-tight text-fg sm:text-[3.4rem]">
              <WordsIn text={o.headline} />
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-fg/65"
            >
              {o.desc}
            </motion.p>
            <HeroCtas />
            <TrustRow />
          </div>
          <motion.div
            initial={{ opacity: 0, x: 30, rotateY: -8 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ delay: 0.3, duration: 0.9, ease: EASE }}
            style={{ transformPerspective: 1400 }}
            className="relative min-w-0"
          >
            <div className="pointer-events-none absolute -inset-8 rounded-full blur-3xl" style={{ background: col(tone, 0.16) }} />
            <div className="relative">{screens[0].render()}</div>
            <motion.div
              className="absolute -bottom-6 -left-6 hidden h-24 w-36 overflow-hidden rounded-2xl border border-line/10 bg-[#F7F6F1] shadow-card sm:block"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <Scene3D slug={o.slug} tone={tone} />
            </motion.div>
          </motion.div>
        </div>
        {d.stats && (
          <div className="relative mx-auto mt-16 max-w-7xl px-4 sm:px-6">
            <StatsRow stats={d.stats} tone={tone} />
          </div>
        )}
      </section>

      <SubNav items={nav} tone={tone} />

      {/* OVERVIEW - at a glance */}
      <section id="overview" className="bt-anchor py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHead eyebrow="At a glance" title={`${o.name} in one look`} desc={o.short + "."} tone={tone} />
          <div className="mt-12 grid gap-5 lg:grid-cols-[1.05fr_1fr]">
            <Reveal>
              <div className="relative h-[360px] overflow-hidden rounded-[2rem] border border-line/10 bg-[#F7F6F1]">
                <div className="absolute inset-0 scale-[1.35]">
                  <Scene3D slug={o.slug} tone={tone} />
                </div>
                <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#0B0F0E] shadow-sm">
                  {o.name}
                </span>
              </div>
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { t: "What it is", body: <p className="text-sm leading-relaxed text-fg/65">{o.headline}</p> },
                {
                  t: "Who it's for",
                  body: (
                    <div className="flex flex-wrap gap-1.5">
                      {o.who.slice(0, 5).map((w) => (
                        <span key={w} className="rounded-full px-2.5 py-1 text-xs font-medium" style={{ background: col(tone, 0.12), color: col(tone) }}>
                          {w}
                        </span>
                      ))}
                    </div>
                  ),
                },
                {
                  t: "How you get it",
                  body: (
                    <ul className="space-y-1.5">
                      {(DELIVERED[c.slug] ?? []).map((x) => (
                        <li key={x} className="flex items-center gap-2 text-sm text-fg/70">
                          <span className="h-1.5 w-1.5 rounded-full" style={{ background: col(tone) }} /> {x}
                        </li>
                      ))}
                    </ul>
                  ),
                },
                {
                  t: "Works with",
                  body: (
                    <div className="space-y-1.5">
                      {connects.map((x) => (
                        <a key={x.slug} href={offeringHref(x.category.slug, x.slug)} className="group flex items-center gap-2 text-sm font-medium text-fg/75 hover:text-fg">
                          <x.icon className="h-4 w-4" style={{ color: col(x.category.tone) }} /> {x.name}
                          <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" />
                        </a>
                      ))}
                    </div>
                  ),
                },
              ].map((b, i) => (
                <Reveal key={b.t} delay={i * 0.07}>
                  <div className="h-full rounded-3xl border border-line/10 bg-raise p-6 transition hover:-translate-y-1 hover:shadow-card">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-fg/45">{b.t}</p>
                    <div className="mt-3">{b.body}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SCREENS */}
      <section id="screens" className="bt-anchor bg-raise/40 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHead eyebrow="Product screens" title={`See ${o.name} in action`} desc="The screens your team and your users work with every day." tone={tone} />
          <div className="mt-12">
            <ScreenGallery screens={screens} tone={tone} />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="bt-anchor py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHead eyebrow="Features" title={`Everything ${o.name} does for you`} tone={tone} />
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {o.features.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.07} className={cn(i === 0 && "md:col-span-2 lg:col-span-1 lg:row-span-2")}>
                <div
                  className={cn(
                    "group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line/10 bg-raise p-7 transition duration-300 hover:-translate-y-1 hover:border-line/25 hover:shadow-card",
                    i === 0 && "justify-end lg:min-h-[340px]"
                  )}
                >
                  {i === 0 && (
                    <>
                      <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full" style={{ background: `radial-gradient(circle, ${col(tone, 0.25)}, transparent 70%)` }} />
                      <motion.span
                        className="pointer-events-none absolute right-6 top-6 opacity-[0.12]"
                        style={{ color: col(tone) }}
                        animate={{ rotate: [0, 8, -6, 0], y: [0, -8, 0] }}
                        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
                      >
                        <o.icon className="h-40 w-40" strokeWidth={1.2} />
                      </motion.span>
                    </>
                  )}
                  <span className="relative grid h-11 w-11 place-items-center rounded-2xl transition duration-300 group-hover:scale-110 group-hover:rotate-6" style={{ background: col(tone, 0.14), color: col(tone) }}>
                    {(() => {
                      const I = FEATURE_ICONS[i % FEATURE_ICONS.length];
                      return <I className="h-5 w-5" />;
                    })()}
                  </span>
                  <h3 className={cn("relative mt-5 font-semibold text-fg", i === 0 ? "text-2xl" : "text-lg")}>{f.title}</h3>
                  <p className={cn("relative mt-2 leading-relaxed text-fg/60", i === 0 ? "max-w-md text-[15px]" : "text-sm")}>{f.desc}</p>
                  <motion.span
                    className="absolute bottom-0 left-0 h-1"
                    style={{ background: col(tone) }}
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.12, duration: 0.9, ease: EASE }}
                  />
                </div>
              </Reveal>
            ))}
            <Reveal delay={0.3}>
              <a
                href="#contact"
                className="group relative flex h-full min-h-[180px] flex-col justify-between overflow-hidden rounded-3xl bg-coal p-7 text-paper transition duration-300 hover:-translate-y-1"
              >
                <span className="pointer-events-none absolute -bottom-16 -right-16 h-48 w-48 rounded-full glow-volt transition duration-500 group-hover:scale-150" />
                <p className="relative text-lg font-semibold">See {o.name} on your own data</p>
                <span className="relative inline-flex items-center gap-2 text-sm font-bold text-volt">
                  Request a walkthrough <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </a>
            </Reveal>
          </div>
          {d.capabilities && (
            <div className="mt-12">
              <Reveal>
                <p className="mb-4 text-sm font-semibold text-fg/50">Capabilities included</p>
              </Reveal>
              <CapabilityCloud items={d.capabilities} tone={tone} />
            </div>
          )}
        </div>
      </section>

      {c.slug === "loyalty" && (
        <section className="border-y border-line/10 bg-raise/40 py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <p className="text-center text-sm font-semibold text-fg/50">25 program types we run for brands</p>
          </div>
          <div className="mt-5">
            <ProgramMarquee />
          </div>
        </section>
      )}

      {/* USE CASES */}
      {["gift-card-api", "supergift", "reward-store", "rewardx", "corporate-gifting", "festive-gifting", "employee-rewards"].includes(o.slug) && (
        <section className="border-y border-line/10 bg-raise/40 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <BrandShowcase />
          </div>
        </section>
      )}

      {d.useCases && d.useCases.length > 0 && (
        <section id="use-cases" className="bt-anchor py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <SectionHead eyebrow="Use cases" title="How businesses put it to work" tone={tone} />
            <div className="mt-12">
              <UseCaseCards items={d.useCases} tone={tone} />
            </div>
          </div>
        </section>
      )}

      {/* INDUSTRY USE CASES - from the industry solutions */}
      {(() => {
        const inds = INDUSTRIES_FULL.flatMap((ind) => ind.plays.filter((p) => p.product === o.slug).map((p) => ({ ind, p })));
        if (!inds.length) return null;
        return (
          <section className="py-16 sm:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
              <SectionHead eyebrow="By industry" title={`${o.name} across industries`} desc="How different industries use it - open an industry for its full playbook." tone={tone} />
              <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {inds.map(({ ind, p }, i) => (
                  <Reveal key={ind.slug + p.title} delay={(i % 3) * 0.06}>
                    <a href={`/solutions/${ind.slug}`} className="group flex h-full gap-3 rounded-2xl border border-line/10 bg-raise p-4 transition hover:border-line/25">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl" style={{ background: col(ind.tone, 0.14), color: col(ind.tone) }}>
                        <ind.icon className="h-[18px] w-[18px]" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[11px] font-semibold uppercase tracking-[0.12em]" style={{ color: col(ind.tone) }}>{ind.name}</span>
                        <span className="mt-1 block font-semibold leading-snug text-fg">{p.title}</span>
                        <span className="mt-1 block text-[13px] leading-relaxed text-fg/55">{p.desc}</span>
                      </span>
                    </a>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        );
      })()}

      {/* HOW IT WORKS + BUILT FOR */}
      <section id="how-it-works" className="bt-anchor bg-raise/40 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHead eyebrow="How it works" title="From first call to live in four steps" tone={tone} />
          <div className="mt-14">
            <Stepper steps={o.steps} tone={tone} />
          </div>
        </div>
      </section>

      {/* FAQ */}
      {faqs.length > 0 && (
        <section id="faq" className="bt-anchor py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.6fr]">
            <SectionHead eyebrow="FAQs" title="Questions, answered" desc="Anything else? Our team is a message away." tone={tone} />
            <FaqList items={faqs} tone={tone} />
          </div>
        </section>
      )}

      {/* CONTACT */}
      <section id="contact" className="bt-anchor pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <LeadForm product={o.name} tone={tone} />
          </Reveal>
        </div>
      </section>

      {/* SIBLINGS */}
      {siblings.length > 0 && (
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex items-end justify-between gap-4">
              <Reveal>
                <h2 className="text-2xl font-bold text-fg sm:text-3xl">More in {c.name}</h2>
              </Reveal>
              <a href={`/platform/${c.slug}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-fg/65 hover:text-fg">
                <ArrowLeft className="h-4 w-4" /> All {c.name}
              </a>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {siblings.map((sib, i) => (
                <Reveal key={sib.slug} delay={i * 0.05}>
                  <a
                    href={offeringHref(c.slug, sib.slug)}
                    className="group flex h-full flex-col rounded-2xl border border-line/10 bg-raise p-5 transition hover:-translate-y-1 hover:border-line/25 hover:shadow-card"
                  >
                    <span className="flex items-center justify-between">
                      <sib.icon className="h-5 w-5" style={{ color: col(tone) }} />
                      <ArrowUpRight className="h-4 w-4 text-fg/25 transition group-hover:rotate-45 group-hover:text-fg" />
                    </span>
                    <span className="mt-4 text-sm font-semibold text-fg">{sib.name}</span>
                    <span className="mt-1 text-xs text-fg/55">{sib.short}</span>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <OtherCategories items={CATEGORIES.filter((x) => x.slug !== c.slug)} />
    </main>
  );
}
