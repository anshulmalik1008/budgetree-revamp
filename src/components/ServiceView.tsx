"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, CheckCircle2, ChevronRight } from "lucide-react";
import { SERVICES, SUPERGIFT_BRANDS, getService, type Service } from "@/data/services";
import { CtaBand } from "@/components/PageBits";
import { EASE, Reveal, cn } from "@/components/ui";
import { FaqList, LeadForm, SectionHead, Stepper } from "@/components/portfolio/PageKit";
import { ServiceVisual, SuperCards } from "@/components/ServiceVisuals";
import BrandShowcase from "@/components/BrandShowcase";


function Marquee({ items, dark }: { items: string[]; dark?: boolean }) {
  return (
    <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
      <div className="animate-marquee flex w-max" style={{ animationDuration: `${items.length * 2.6}s` }}>
        {[0, 1].map((k) => (
          <div key={k} className="flex gap-3 pr-3" aria-hidden={k === 1}>
            {items.map((b) => (
              <span
                key={b}
                className={cn(
                  "flex h-14 min-w-[150px] items-center justify-center whitespace-nowrap rounded-2xl px-6 font-display text-[15px] font-bold tracking-tight",
                  dark ? "border border-white/10 bg-white/[0.04] text-white/85" : "border border-line/10 bg-raise text-fg/80"
                )}
              >
                {b}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Hero({ s }: { s: Service }) {
  const dark = s.slug === "supergift";
  return (
    <section className={cn("relative overflow-hidden pb-16 pt-32 sm:pt-40", dark && "bt-on-dark bg-black text-white")}>
      {dark ? (
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(ellipse 70% 55% at 75% 35%, rgba(120,120,120,0.22), transparent 60%), radial-gradient(ellipse 50% 40% at 10% 85%, rgba(255,255,255,0.05), transparent 55%)" }}
        />
      ) : (
        <>
          <div className="dot-grid pointer-events-none absolute inset-x-0 top-0 h-[700px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_10%,black,transparent)]" />
          <div className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full opacity-25 blur-3xl" style={{ background: `radial-gradient(circle, ${s.hue[0]}, transparent 65%)` }} />
          <div className="pointer-events-none absolute -left-40 top-60 h-[420px] w-[420px] rounded-full opacity-15 blur-3xl" style={{ background: `radial-gradient(circle, ${s.hue[1]}, transparent 65%)` }} />
        </>
      )}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <nav className={cn("flex items-center gap-1.5 text-sm", dark ? "text-white/50" : "text-fg/50")}>
          <a href="/" className={cn("transition", dark ? "hover:text-white" : "hover:text-fg")}>Home</a>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className={cn("font-semibold", dark ? "text-white" : "text-fg")}>{s.name}</span>
        </nav>
        <div className="mt-8 grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
          <div className="min-w-0">
            <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE }}
              className={cn("inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em]", dark ? "border-white/15 bg-white/5 text-white/75" : "border-line/15 bg-raise/80 text-fg/70")}>
              <s.icon className="h-3.5 w-3.5" style={{ color: dark ? undefined : s.hue[0] }} /> {s.eyebrow}
            </motion.p>
            <motion.h1 initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
              className={cn("mt-5 font-display text-[2.6rem] font-bold leading-[1.02] tracking-[-0.03em] sm:text-6xl lg:text-[4.1rem]", dark ? "text-white" : "text-fg")}>
              {s.title}{" "}
              <span className="bg-clip-text text-transparent" style={{ backgroundImage: dark ? "linear-gradient(100deg,#6B7280,#F5F5F5 55%,#9CA3AF)" : `linear-gradient(100deg, ${s.hue[0]}, ${s.hue[1]})` }}>
                {s.accent}
              </span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.16, ease: EASE }}
              className={cn("mt-6 max-w-xl text-base leading-relaxed sm:text-lg", dark ? "text-white/65" : "text-fg/65")}>
              {s.desc}
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.24, ease: EASE }} className="mt-8 flex flex-wrap gap-3">
              <a href="#talk" className={cn("group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[15px] font-bold transition", dark ? "bg-white text-black hover:bg-white/90" : "bg-volt text-coal shadow-glow hover:brightness-95")}>
                Talk to us <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a href={`/demo?product=${encodeURIComponent(s.name)}`} className={cn("inline-flex items-center gap-2 rounded-full border px-7 py-3.5 text-[15px] font-semibold transition", dark ? "border-white/20 text-white hover:border-white/40" : "border-line/20 text-fg hover:border-line/40")}>
                Book a demo
              </a>
            </motion.div>
            <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mt-7 flex flex-wrap gap-x-5 gap-y-2.5">
              {s.badges.map((b) => (
                <li key={b} className={cn("flex items-center gap-1.5 text-sm font-medium", dark ? "text-white/70" : "text-fg/65")}>
                  <CheckCircle2 className="h-4 w-4" style={{ color: dark ? "#D1D5DB" : s.hue[0] }} /> {b}
                </li>
              ))}
            </motion.ul>
          </div>
          <motion.div initial={{ opacity: 0, scale: 0.95, y: 24 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.15, ease: EASE }} className="min-w-0">
            {dark ? <SuperCards /> : <ServiceVisual slug={s.slug} hue={s.hue} />}
          </motion.div>
        </div>

        {/* stats */}
        <div className={cn("mt-14 grid grid-cols-1 overflow-hidden rounded-[1.75rem] border sm:grid-cols-3", dark ? "border-white/10 bg-white/[0.03]" : "border-line/10 bg-raise/80")}>
          {s.stats.map((st, i) => (
            <Reveal key={st.label} delay={i * 0.06}>
              <div className={cn("px-6 py-6 sm:px-8", i > 0 && (dark ? "border-t border-white/10 sm:border-l sm:border-t-0" : "border-t border-line/10 sm:border-l sm:border-t-0"))}>
                <p className={cn("font-display text-3xl font-bold tracking-tight sm:text-4xl", dark ? "text-white" : "text-fg")}>{st.value}</p>
                <p className={cn("mt-1 text-sm", dark ? "text-white/55" : "text-fg/55")}>{st.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ServiceView({ slug }: { slug: string }) {
  const s = getService(slug)!;
  const dark = s.slug === "supergift";
  const related = s.related;
  const others = SERVICES.filter((x) => x.slug !== s.slug);
  const marquee = s.slug === "supergift" ? SUPERGIFT_BRANDS : null;
  const showcase = s.slug === "gift-card-api" || s.slug === "corporate-gifts";

  return (
    <main className="overflow-x-clip">
      <Hero s={s} />

      {marquee && (
        <section className={cn("py-12", dark ? "bt-on-dark bg-[#0a0a0a]" : "border-y border-line/10 bg-raise/40")}>
          <p className={cn("mb-6 text-center text-xs font-bold uppercase tracking-[0.2em]", dark ? "text-white/45" : "text-fg/45")}>
            {dark ? "Accepted at India's most loved brands" : "Catalogue across every category"}
          </p>
          <Marquee items={marquee} dark={dark} />
        </section>
      )}

      {showcase && (
        <section className="border-y border-line/10 bg-raise/40 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <BrandShowcase />
          </div>
        </section>
      )}

      {/* features */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHead eyebrow={`Why ${s.name}`} title={dark ? "Gifting made super." : `Everything you need, in one ${s.cta === "build" ? "partner" : "place"}.`} tone={s.tone} />
          <div className={cn("mt-10 grid gap-4 sm:grid-cols-2", s.features.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3")}>
            {s.features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: (i % 3) * 0.07, ease: EASE }}
                className="group relative overflow-hidden rounded-[1.6rem] border border-line/10 bg-raise p-6 transition duration-300 hover:-translate-y-1 hover:border-line/25"
              >
                <span className="pointer-events-none absolute -right-14 -top-14 h-36 w-36 rounded-full opacity-0 blur-2xl transition duration-500 group-hover:opacity-40" style={{ background: s.hue[0] }} />
                <span className="relative grid h-12 w-12 place-items-center rounded-2xl text-white" style={{ background: dark ? "linear-gradient(135deg,#111,#3f3f46)" : `linear-gradient(135deg, ${s.hue[0]}, ${s.hue[1]})` }}>
                  <f.icon className="h-5 w-5" />
                </span>
                <h3 className="relative mt-5 text-lg font-bold text-fg">{f.title}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-fg/60">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* use cases */}
      <section className="border-y border-line/10 bg-raise/40 py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHead eyebrow="Use cases" title={dark ? "One card, every use case." : "Where teams use it."} tone={s.tone} />
            <Reveal delay={0.1}>
              <div className="mt-6 flex flex-wrap gap-2">
                {related.map((r) => (
                  <a key={r.href} href={r.href} className="inline-flex items-center gap-1.5 rounded-full border border-line/15 bg-base px-3.5 py-1.5 text-[13px] font-semibold text-fg/70 transition hover:border-line/30 hover:text-fg">
                    {r.label} <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {s.useCases.map((u, i) => (
              <Reveal key={u.title} delay={i * 0.06}>
                <div className="flex h-full flex-col rounded-[1.6rem] border border-line/10 bg-base p-6">
                  <span className="font-display text-sm font-bold tabular-nums" style={{ color: dark ? undefined : s.hue[0] }}>
                    0{i + 1}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-fg">{u.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg/60">{u.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* steps */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHead eyebrow="How it works" title="Live in four simple steps." tone={s.tone} />
          <div className="mt-12">
            <Stepper steps={s.steps} tone={s.tone} />
          </div>
        </div>
      </section>

      {/* faq */}
      <section className="border-t border-line/10 bg-raise/40 py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <SectionHead eyebrow="FAQ" title="Questions, answered." desc="Can't find what you need? Write to sales@budgetree.in." tone={s.tone} />
          <FaqList items={s.faqs} tone={s.tone} />
        </div>
      </section>

      {/* lead form */}
      <section id="talk" className="bt-anchor py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <LeadForm product={s.name} tone={s.tone} />
        </div>
      </section>

      {/* more services */}
      <section className="border-t border-line/10 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <h2 className="font-display text-3xl font-bold text-fg sm:text-4xl">
              More from <span className="bt-grad-text">Budgetree.</span>
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {others.map((r, i) => (
              <Reveal key={r.slug} delay={i * 0.05}>
                <a href={`/${r.slug}`} className="group flex h-full flex-col rounded-[1.4rem] border border-line/10 bg-raise p-5 transition duration-300 hover:-translate-y-1 hover:border-line/25">
                  <span className="grid h-10 w-10 place-items-center rounded-xl text-white" style={{ background: r.slug === "supergift" ? "linear-gradient(135deg,#111,#52525b)" : `linear-gradient(135deg, ${r.hue[0]}, ${r.hue[1]})` }}>
                    <r.icon className="h-[18px] w-[18px]" />
                  </span>
                  <p className="mt-4 flex items-center justify-between gap-2 font-bold text-fg">
                    {r.name}
                    <ArrowRight className="h-4 w-4 shrink-0 text-fg/40 transition group-hover:translate-x-0.5 group-hover:text-fg" />
                  </p>
                  <p className="mt-1 text-[13px] leading-snug text-fg/55">
                    {r.title} {r.accent}
                  </p>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
