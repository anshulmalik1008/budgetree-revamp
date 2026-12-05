"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight, ArrowUpRight, Award, BadgeCheck, CalendarCheck, ChevronLeft, ChevronRight,
  Compass, FileCheck2, KeyRound, Landmark, Layers3, Mail, MapPin, Phone, Plus,
  Scale, ShieldCheck, Target, TrendingUp, Trophy, UserCheck
} from "lucide-react";
import { useState } from "react";
import { EASE, Magnetic, Reveal, SectionTag, cn } from "@/components/ui";
import { LogoMarquee } from "@/components/Marquee";
import { CATEGORIES, COMPANY_STATS } from "@/data/portfolio";
import { CountUp } from "@/components/ui";

/* Facts on this page come from Budgetree's Product Portfolio 2026. */

const STORY = [
  {
    year: "2019", label: "The beginning", title: "It started with gift cards.",
    text: "Budgetree began in 2019 with digital gift cards for businesses - helping companies reward and gift their people, partners and customers with brands they love.",
    tags: ["Founded in India", "Digital gift cards", "Corporate gifting"],
  },
  {
    year: "2024", label: "Rewards, loyalty and payments", title: "From gifts to full programmes.",
    text: "We moved into rewards and loyalty - channel loyalty for dealers, distributors and retailers, customer and employee programmes, and the redemption store that ties them together.",
    tags: ["Channel loyalty", "Redemption Portal", "SiriPay"],
  },
  {
    year: "2025", label: "Payments", title: "Rewards meet real-time money.",
    text: "Payouts and UPI joined the platform - bulk payouts from a client's own bank account through connected banking, and instant cashback through QR Cashtoken.",
    tags: ["Payouts", "UPI", "QR Cashtoken"],
  },
  {
    year: "2026", label: "Full platform", title: "Ten solutions. One ecosystem.",
    text: "Today Budgetree runs loyalty, rewards, gifting, payouts, APIs, business software, HR and custom development - use one product, or all of them.",
    tags: ["10 solutions", "SDK + API", "Built in-house"],
  },
];

const AWARDS = [
  {
    title: "Outlook Business Spotlight",
    sub: "Indo Global Awards - Excellence in Employee & Customer Engagement Solutions",
    img: "/images/recognition/outlook-award.webp",
  },
  { title: "Indo Global Business Excellence Awards", sub: "2024" },
  { title: "CHRO Employers of the Future", sub: "2024" },
  { title: "ET Now Tech Awards", sub: "2025" },
];

const CERTS = [
  { img: "/images/recognition/iso-27001-certificate.webp", title: "ISO/IEC 27001:2022", sub: "Certified information security management", wide: true },
  { img: "/images/recognition/face-member.webp", title: "FACE member", sub: "Member of the RBI-recognised self-regulatory organisation for fintech" },
  { img: "/images/recognition/dpiit.webp", title: "DPIIT recognised", sub: "Startup recognised by the Government of India" },
];

const CONTROLS = [
  { icon: KeyRound, t: "Signed API requests with key rotation" },
  { icon: UserCheck, t: "Maker-checker approvals on payouts" },
  { icon: Scale, t: "Per-client limits with automatic hold" },
  { icon: FileCheck2, t: "Auto-reconciliation and full audit trail" },
  { icon: ShieldCheck, t: "RBI-compliant payout flows" },
  { icon: Landmark, t: "Integrated with multiple banking partners" },
  { icon: BadgeCheck, t: "Cards issued on partner PPI licences" },
  { icon: UserCheck, t: "Verified onboarding with KYC APIs" },
];

const PLATFORMS = [
  { key: "omnism", name: "Omnism", type: "Loyalty & partner engagement", image: "/images/portals/omnism.webp",
    description: "A digital environment for partner engagement, rewards journeys and performance-linked programs.",
    points: ["Partner journeys", "Reward experiences", "Campaign visibility"] },
  { key: "vyapaarx", name: "VyapaarX", type: "Trade & distribution", image: "/images/portals/vyapaarx.webp",
    description: "A business-facing experience designed around the needs of trade and distribution networks.",
    points: ["Trade operations", "Connected workflows", "Business visibility"] },
  { key: "siripay", name: "SiriPay", type: "Digital gifting marketplace", image: "/images/portals/siripay.webp",
    description: "Our gifting experience for exploring digital gift cards and rewards in one place.",
    points: ["Gift-card discovery", "Brand choice", "Digital delivery"] },
  { key: "business-portal", name: "Business Portal", type: "Enterprise dashboard", image: "/images/portals/business-portal.webp",
    description: "A central workspace for business teams to access digital programs and day-to-day operations.",
    points: ["Centralized access", "Operational views", "Program management"] },
  { key: "intellicore", name: "Intellicore AI", type: "Intelligent engagement", image: "/images/portals/intellicore.webp",
    description: "An exploration of AI-enabled experiences across rewards, engagement, loyalty and payouts.",
    points: ["Connected experiences", "Product innovation", "AI-first thinking"] },
];

const PRINCIPLES = [
  { num: "01", icon: Compass, title: "Start with the real problem", copy: "Every product should solve a genuine challenge for a customer, a partner or an enterprise team." },
  { num: "02", icon: ShieldCheck, title: "Build for trust", copy: "Thoughtful controls, visibility, responsible data handling and reliable business processes matter." },
  { num: "03", icon: Target, title: "Make engagement measurable", copy: "A reward means more when businesses can understand the behavior, participation and outcomes behind it." },
  { num: "04", icon: TrendingUp, title: "Keep moving forward", copy: "We learn from customers, improve our technology and evolve the experiences we build." },
];

const FAQS = [
  { q: "When was Budgetree founded?", a: "Budgetree was founded in 2019. It started with digital gift cards, moved into rewards, loyalty and payments in 2024, added payouts and UPI in 2025, and became a full platform of ten solutions in 2026." },
  { q: "What is the difference between Budgetree and SiriPay?", a: "Budgetree Technology Pvt. Ltd. is the company. SiriPay is our brand - used across our portals, cards and apps." },
  { q: "What does Budgetree do?", a: "We help enterprises run loyalty programmes, rewards and redemption, corporate gifting, payouts, APIs, business software and HR - and we build custom apps and platforms to a client's brief." },
  { q: "Who uses Budgetree?", a: "250+ enterprises across banking and fintech, FMCG, building materials, automotive, retail, manufacturing, technology and more, reaching their employees, customers, dealers, distributors, retailers and influencers." },
  { q: "How can a company start working with Budgetree?", a: "Book a demo. We start with a discovery call, show a personalised demo for your use case, then share a clear proposal and go live with dedicated support." },
];

function PortalShowcase() {
  const [active, setActive] = useState(0);
  const portal = PLATFORMS[active];
  return (
    <div className="overflow-hidden rounded-[2rem] border border-line/15 bg-raise shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line/10 px-5 py-5 sm:px-7">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-acc/10 text-acc"><Layers3 className="h-5 w-5" /></span>
          <div><div className="font-display text-sm font-bold text-fg">Inside our ecosystem</div><p className="text-xs text-fg/70">Actual product-interface previews</p></div>
        </div>
        <span className="rounded-full border border-line/15 px-3 py-1 text-xs font-semibold text-fg/60">0{active+1} / 0{PLATFORMS.length}</span>
      </div>
      <div className="grid lg:grid-cols-[0.38fr_0.62fr]">
        <div className="flex flex-col justify-between border-b border-line/10 p-6 sm:p-8 lg:border-b-0 lg:border-r lg:p-10">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-[0.19em] text-acc">{portal.type}</span>
            <AnimatePresence mode="wait">
              <motion.div key={portal.key} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}>
                <h3 className="mt-4 font-display text-4xl font-bold tracking-tight text-fg sm:text-5xl">{portal.name}</h3>
                <p className="mt-5 max-w-sm text-base leading-relaxed text-fg/70">{portal.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">{portal.points.map((item) => (
                  <span key={item} className="rounded-full border border-line/15 bg-sunken/40 px-3 py-1.5 text-xs font-medium text-fg/75">{item}</span>
                ))}</div>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="mt-10 flex items-center gap-2">
            <button type="button" aria-label="Previous platform" onClick={() => setActive((active-1+PLATFORMS.length)%PLATFORMS.length)} className="grid h-11 w-11 place-items-center rounded-full border border-line/20 text-fg transition hover:border-acc/50 hover:bg-acc/10"><ChevronLeft className="h-5 w-5" /></button>
            <button type="button" aria-label="Next platform" onClick={() => setActive((active+1)%PLATFORMS.length)} className="grid h-11 w-11 place-items-center rounded-full border border-line/20 text-fg transition hover:border-acc/50 hover:bg-acc/10"><ChevronRight className="h-5 w-5" /></button>
            <span className="ml-3 text-xs font-semibold text-fg/65">Explore platforms</span>
          </div>
        </div>
        <div className="relative flex min-h-[360px] items-center justify-center overflow-hidden bg-sunken/35 p-5 sm:min-h-[460px] sm:p-8">
          <div className="pointer-events-none absolute inset-0 dot-grid opacity-45" />
          <div className="pointer-events-none absolute left-1/4 top-1/4 h-48 w-48 rounded-full bg-jade/10 blur-3xl" />
          <AnimatePresence mode="wait">
            <motion.div key={portal.image} initial={{ opacity: 0, scale: 0.96, x: 15 }}
              animate={{ opacity: 1, scale: 1, x: 0 }} exit={{ opacity: 0, scale: 0.98, x: -15 }}
              transition={{ duration: 0.36, ease: EASE }} className="relative flex h-full w-full items-center justify-center">
              <img src={portal.image} alt={portal.name + " platform interface preview"} loading="lazy"
                className="block max-h-[530px] w-full rounded-2xl border border-line/15 bg-raise object-contain shadow-[0_20px_70px_rgba(0,0,0,.15)]" />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line/10 px-6 py-4 sm:px-8">
        <div className="flex flex-wrap">{PLATFORMS.map((item, i) => (
          <button key={item.key} onClick={() => setActive(i)} type="button" aria-label={"Show " + item.name}
            aria-pressed={i===active} className="group grid h-6 min-w-6 place-items-center px-1">
            <span className={cn("block h-2 rounded-full transition-all duration-300", i===active ? "w-9 bg-acc" : "w-2 bg-line/25 group-hover:bg-acc/50")} />
          </button>
        ))}</div>
        <a href="/demo" className="inline-flex items-center gap-2 text-xs font-bold text-acc">Explore a demo <ArrowUpRight className="h-4 w-4" /></a>
      </div>
    </div>
  );
}

export default function AboutPage() {
  const [selectedYear, setSelectedYear] = useState(STORY.length - 1);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const selected = STORY[selectedYear];

  return (
    <main className="overflow-x-clip bg-base">
      {/* ---------- HERO ---------- */}
      <section className="relative isolate overflow-hidden pb-20 pt-36 sm:pb-24 sm:pt-44">
        <div className="pointer-events-none absolute inset-0 dot-grid [mask-image:radial-gradient(ellipse_80%_70%_at_50%_20%,black,transparent)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <SectionTag index="" label="About Budgetree" />
            <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, ease: EASE }}
              className="mt-6 max-w-3xl font-display text-[clamp(2.6rem,5.6vw,5rem)] font-bold leading-[1.02] tracking-[-0.035em] text-fg">
              Seven years of <span className="bt-grad-text">rewarding India.</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.65 }}
              className="mt-6 max-w-xl text-[15px] leading-relaxed text-fg/65 sm:text-lg">
              We empower businesses with innovative, scalable technology across loyalty, rewards, fintech, workforce management and channel engagement - designed to improve efficiency, drive engagement and accelerate growth.
            </motion.p>
            <p className="mt-4 text-sm text-fg/70">
              <b className="text-fg/80">Budgetree</b> is our company. <b className="text-fg/80">SiriPay</b> is our brand - across our portals, cards and apps.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#story" className="group inline-flex items-center gap-2 rounded-full bg-volt px-6 py-3.5 text-sm font-bold text-coal transition hover:scale-[1.02]">
                Our story <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a href="#contact" className="bt-grad-border inline-flex items-center gap-2 rounded-full bg-raise/50 px-6 py-3.5 text-sm font-semibold text-fg">
                Contact us <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
            <dl className="mt-10 grid max-w-xl grid-cols-2 gap-4 border-t border-line/10 pt-6 sm:grid-cols-4">
              {COMPANY_STATS.map((s) => (
                <div key={s.label}>
                  <dd className="font-display text-2xl font-bold tracking-tight text-fg sm:text-3xl">
                    {s.plain ? s.value : <CountUp end={s.value} suffix={s.suffix} />}
                  </dd>
                  <dt className="mt-1 text-xs text-fg/65">{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>

          {/* award spotlight */}
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2, duration: 0.8, ease: EASE }} className="relative mx-auto w-full max-w-[560px]">
            <div className="overflow-hidden rounded-[2rem] border border-line/10 bg-raise shadow-[0_40px_100px_-40px_rgba(0,0,0,0.5)]">
              <img src="/images/recognition/award-ceremony.webp" alt="Budgetree receiving the Excellence in Employee & Customer Engagement Solutions award" className="block h-auto w-full" />
              <div className="flex items-center gap-4 p-5">
                <img src="/images/recognition/outlook-award.webp" alt="" className="h-16 w-16 shrink-0 object-contain" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-electric">Award winner</p>
                  <p className="mt-1 font-display font-bold leading-snug text-fg">Excellence in Employee & Customer Engagement Solutions</p>
                  <p className="text-sm text-fg/70">Outlook Business Spotlight - Indo Global Awards</p>
                </div>
              </div>
            </div>
            <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity }} className="absolute -left-4 -top-5 hidden rounded-2xl bg-white p-2 shadow-xl sm:block">
              <img src="/images/recognition/face-member.webp" alt="FACE member" className="h-16 w-16" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ---------- STORY ---------- */}
      <section id="story" className="bt-anchor-plain border-y border-line/10 bg-raise/50 py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionTag index="" label="Our story" />
          <Reveal>
            <h2 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight text-fg sm:text-5xl">
              From gift cards to <span className="bt-grad-text">one ecosystem.</span>
            </h2>
          </Reveal>
          {/* timeline rail */}
          <div className="relative mt-12">
            <div className="absolute left-0 right-0 top-[22px] h-[2px] bg-line/10" />
            <motion.div className="absolute left-0 top-[22px] h-[2px] bg-gradient-to-r from-electric via-cyan to-acc" animate={{ width: `${(selectedYear / (STORY.length - 1)) * 100}%` }} transition={{ duration: 0.6, ease: EASE }} />
            <div className="relative grid grid-cols-4">
              {STORY.map((st, i) => (
                <button key={st.year} type="button" onClick={() => setSelectedYear(i)} className="group flex flex-col items-start text-left">
                  <span className={cn("grid h-11 w-11 place-items-center rounded-full border-2 text-xs font-bold transition", i <= selectedYear ? "border-transparent bg-fg text-base" : "border-line/20 bg-base text-fg/65 group-hover:border-line/40")}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={cn("mt-3 font-display text-xl font-bold sm:text-3xl", i === selectedYear ? "text-fg" : "text-fg/60")}>{st.year}</span>
                  <span className="mt-1 hidden text-xs text-fg/65 sm:block">{st.label}</span>
                </button>
              ))}
            </div>
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={selected.year} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35, ease: EASE }}
              className="mt-10 grid gap-8 rounded-[2rem] border border-line/10 bg-raise p-7 sm:p-10 lg:grid-cols-[0.4fr_0.6fr]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-electric">{selected.label}</p>
                <p className="mt-3 font-display text-6xl font-black tracking-tight text-fg sm:text-7xl">{selected.year}</p>
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold text-fg sm:text-3xl">{selected.title}</h3>
                <p className="mt-4 leading-relaxed text-fg/65">{selected.text}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {selected.tags.map((t) => (
                    <span key={t} className="rounded-full border border-line/15 bg-sunken/40 px-3 py-1.5 text-xs font-medium text-fg/75">{t}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ---------- AWARDS ---------- */}
      <section id="awards" className="bt-anchor-plain py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionTag index="" label="Awards & recognition" />
          <Reveal>
            <h2 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight text-fg sm:text-5xl">
              Recognised for <span className="bt-grad-text">engagement that works.</span>
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {AWARDS.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.07}>
                <div className={cn("group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border p-6 transition hover:-translate-y-1", i === 0 ? "border-honey/30" : "border-line/10")}
                  style={{ background: i === 0 ? "linear-gradient(160deg, rgb(var(--c-honey) / 0.18), rgb(var(--c-honey) / 0.03))" : undefined }}>
                  <div className="grid h-24 place-items-center">
                    {a.img ? (
                      <motion.img src={a.img} alt="" className="h-24 w-24 object-contain drop-shadow-xl" animate={{ y: [0, -6, 0] }} transition={{ duration: 4, repeat: Infinity }} />
                    ) : (
                      <span className="grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-[#FFE08A] to-[#E0A21B] shadow-lg transition group-hover:scale-105">
                        <Trophy className="h-9 w-9 text-[#7a4b00]" />
                      </span>
                    )}
                  </div>
                  <p className="mt-6 font-display text-lg font-bold leading-snug text-fg">{a.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-fg/70">{a.sub}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- TRUST ---------- */}
      <section id="trust" className="bt-anchor-plain border-y border-line/10 bg-raise/40 py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionTag index="" label="Certifications & trust" />
          <Reveal>
            <h2 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight text-fg sm:text-5xl">
              Built on <span className="bt-grad-text">trust.</span>
            </h2>
            <p className="mt-4 max-w-2xl text-fg/60">Rewards and payouts move real money. Our platform is built with the security, compliance and controls that enterprises and banks expect.</p>
          </Reveal>
          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {CERTS.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.08}>
                <div className="flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line/10 bg-raise">
                  <div className="grid h-56 place-items-center bg-white p-5">
                    <img src={c.img} alt={c.title} className={cn("max-h-full object-contain", c.wide ? "h-full rounded-md shadow-lg" : "w-40")} />
                  </div>
                  <div className="p-6">
                    <p className="flex items-center gap-2 font-display text-lg font-bold text-fg"><BadgeCheck className="h-5 w-5 text-jade" /> {c.title}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-fg/60">{c.sub}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {CONTROLS.map((c, i) => (
              <Reveal key={c.t} delay={(i % 4) * 0.05}>
                <div className="flex h-full items-start gap-3 rounded-2xl border border-line/10 bg-raise p-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-electric/10 text-electric"><c.icon className="h-[18px] w-[18px]" /></span>
                  <span className="text-sm font-medium leading-snug text-fg/80">{c.t}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- WHAT WE BUILD ---------- */}
      <section id="ecosystem" className="bt-anchor-plain py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionTag index="" label="What we build" />
          <Reveal>
            <h2 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight text-fg sm:text-5xl">
              One partner. <span className="bt-grad-text">Every product.</span>
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((c, i) => (
              <Reveal key={c.slug} delay={(i % 3) * 0.06}>
                <a href={`/platform/${c.slug}`} className="group flex h-full items-start gap-4 rounded-2xl border border-line/10 bg-raise p-5 transition hover:border-line/25">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl" style={{ background: `rgb(var(--c-${c.tone}) / 0.14)`, color: `rgb(var(--c-${c.tone}))` }}>
                    <c.icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-fg">{c.name}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-fg/70">{c.headline}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-fg/65 transition group-hover:text-fg" />
                </a>
              </Reveal>
            ))}
          </div>
          <div className="mt-12">
            <PortalShowcase />
          </div>
        </div>
      </section>

      {/* ---------- NETWORK ---------- */}
      <div id="network" className="bt-anchor-plain border-y border-line/10 bg-raise/30">
        <LogoMarquee />
      </div>

      {/* ---------- PRINCIPLES ---------- */}
      <section className="py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionTag index="" label="How we work" />
          <Reveal>
            <h2 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight text-fg sm:text-5xl">
              Principles that <span className="bt-grad-text">guide us.</span>
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.07}>
                <div className="h-full rounded-[1.75rem] border border-line/10 bg-raise p-6">
                  <div className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-acc/10 text-acc"><p.icon className="h-5 w-5" /></span>
                    <span className="font-display text-sm font-bold text-fg/65">{p.num}</span>
                  </div>
                  <p className="mt-6 font-display text-lg font-bold text-fg">{p.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-fg/60">{p.copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CONTACT ---------- */}
      <section id="contact" className="bt-anchor-plain px-4 pb-24 sm:px-6">
        <div className="bt-on-dark relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-white/10 bg-[#070B10] text-white">
          <div className="pointer-events-none absolute left-1/2 top-[calc(100%-120px)] aspect-square w-[260%] -translate-x-1/2 rounded-full border-t-2 border-[#6E9BFF]/60 shadow-[0_-40px_140px_-10px_rgba(70,120,255,0.5)] sm:w-[170%] lg:w-[130%]" />
          <div className="relative grid gap-10 p-8 sm:p-12 lg:grid-cols-[1.1fr_0.9fr] lg:p-16">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#6E9BFF]/30 bg-[#6E9BFF]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9DB9FF]">
                <span className="h-1.5 w-1.5 rounded-full bg-current" /> Contact us
              </span>
              <h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">
                Let&apos;s build your <span className="bt-grad-text">next programme.</span>
              </h2>
              <p className="mt-4 max-w-md text-white/60">Ready-to-deploy or fully custom - tell us what you want to achieve and we will show you exactly how Budgetree gets you there.</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Magnetic>
                  <a href="/demo" className="flex items-center justify-center gap-2 rounded-full bg-volt px-7 py-4 font-display font-bold text-coal">
                    <CalendarCheck className="h-5 w-5" /> Book a demo
                  </a>
                </Magnetic>
                <a href="/contact" className="flex items-center justify-center gap-2 rounded-full border border-white/20 px-7 py-4 font-display font-semibold text-white transition hover:bg-white/10">
                  Contact page <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
            <div className="space-y-3">
              {[
                { icon: Mail, k: "Email", v: "sales@budgetree.in", href: "mailto:sales@budgetree.in" },
                { icon: Phone, k: "Call", v: "+91 91939 11100", href: "tel:+919193911100" },
                { icon: MapPin, k: "Office", v: "Greater Noida, Uttar Pradesh, India" },
                { icon: Award, k: "Website", v: "www.budgetree.in", href: "https://www.budgetree.in" },
              ].map((c) => {
                const body = (
                  <>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/10 text-[#CDFB47]"><c.icon className="h-5 w-5" /></span>
                    <span>
                      <span className="block text-xs uppercase tracking-[0.14em] text-white/45">{c.k}</span>
                      <span className="block font-semibold">{c.v}</span>
                    </span>
                  </>
                );
                return c.href ? (
                  <a key={c.k} href={c.href} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:bg-white/[0.08]">{body}</a>
                ) : (
                  <div key={c.k} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4">{body}</div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="border-t border-line/10 bg-raise/40 py-24 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionTag index="" label="FAQs" />
            <h2 className="mt-5 font-display text-4xl font-bold leading-tight text-fg sm:text-5xl">Questions about <span className="bt-grad-text">Budgetree</span></h2>
          </div>
          <div className="divide-y divide-line/10 overflow-hidden rounded-3xl border border-line/10 bg-raise">
            {FAQS.map((f, i) => (
              <div key={f.q}>
                <button type="button" onClick={() => setOpenFaq(openFaq === i ? null : i)} aria-expanded={openFaq === i} className="flex w-full items-center justify-between gap-4 p-6 text-left">
                  <span className="font-semibold text-fg">{f.q}</span>
                  <Plus className={cn("h-5 w-5 shrink-0 text-fg/65 transition-transform duration-300", openFaq === i && "rotate-45")} />
                </button>
                <div className={cn("grid transition-[grid-template-rows] duration-300", openFaq === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                  <div className="min-h-0 overflow-hidden">
                    <p className="px-6 pb-6 text-sm leading-relaxed text-fg/65">{f.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
