"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, Users } from "lucide-react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { CATEGORIES } from "@/data/portfolio";
import { INDUSTRIES_FULL, INDUSTRY_GROUPS, familiesFor, industryByLegacy, productRef, type Industry } from "@/data/industries";
import { col } from "../shared";
import { EASE, Magnetic, Reveal, cn } from "../ui";
import { LeadForm, SectionHead, SubNav } from "./PageKit";
import Scene3D from "./Scene3D";

function Backdrop({ tone }: { tone: string }) {
  return (
    <>
      <div className="dot-grid pointer-events-none absolute inset-x-0 top-0 h-[720px] opacity-90 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full blur-3xl" style={{ background: `radial-gradient(circle, ${col(tone, 0.22)}, transparent 65%)` }} />
      <div className="pointer-events-none absolute -left-40 top-40 h-[420px] w-[420px] rounded-full blur-3xl" style={{ background: "radial-gradient(circle, rgb(var(--c-electric) / 0.12), transparent 65%)" }} />
    </>
  );
}

/* ================================================================== */
/* /solutions - every industry                                         */
/* ================================================================== */
export function SolutionsIndex() {
  const router = useRouter();
  // deep links from the old site: /solutions?tab=bfsi
  useEffect(() => {
    const tab = new URLSearchParams(window.location.search).get("tab");
    const ind = tab ? industryByLegacy(tab) : null;
    if (ind) router.replace(`/solutions/${ind.slug}`);
  }, [router]);

  return (
    <main className="relative overflow-x-clip">
      <section className="relative overflow-hidden pb-16 pt-36 sm:pt-40">
        <Backdrop tone="electric" />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6">
          <Reveal>
            <span className="bt-pill">
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              Industry solutions
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mx-auto mt-6 max-w-4xl font-display text-4xl font-bold leading-[1.05] tracking-[-0.025em] text-fg sm:text-6xl">
              Every product. <span className="bt-grad-text">Every industry.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-fg/60 sm:text-lg">
              Loyalty, rewards, gifting, payouts, APIs, business software and custom apps work in any business. Pick your industry to see the plays that matter most in it.
            </p>
          </Reveal>
          <Reveal delay={0.15} className="mt-8 flex flex-wrap justify-center gap-2">
            {INDUSTRY_GROUPS.map((g) => (
              <a key={g} href={`#${g.toLowerCase().replace(/[^a-z]+/g, "-")}`} className="rounded-full border border-line/15 bg-raise/60 px-4 py-2 text-sm font-medium text-fg/75 backdrop-blur transition hover:border-electric/50 hover:text-fg">
                {g}
              </a>
            ))}
          </Reveal>
        </div>
      </section>

      {/* industries by group */}
      <div className="mx-auto max-w-7xl space-y-20 px-4 pb-24 sm:px-6">
        {INDUSTRY_GROUPS.map((g) => (
          <section key={g} id={g.toLowerCase().replace(/[^a-z]+/g, "-")} className="bt-anchor">
            <Reveal>
              <div className="mb-6 flex items-end justify-between gap-4">
                <h2 className="font-display text-2xl font-bold tracking-tight text-fg sm:text-3xl">{g}</h2>
                <span className="text-sm text-fg/65">{INDUSTRIES_FULL.filter((i) => i.group === g).length} industries</span>
              </div>
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {INDUSTRIES_FULL.filter((i) => i.group === g).map((ind, k) => (
                <IndustryCard key={ind.slug} ind={ind} delay={k * 0.06} />
              ))}
            </div>
          </section>
        ))}

        {/* matrix */}
        <section id="matrix" className="bt-anchor">
          <SectionHead eyebrow="Coverage" title="Which products each industry runs" desc="Every product works in every industry - these are the plays we see most often." tone="electric" />
          <div className="mt-10 overflow-x-auto rounded-3xl border border-line/10 bg-raise">
            <table className="w-full min-w-[860px] text-left text-sm">
              <thead>
                <tr className="border-b border-line/10">
                  <th className="sticky left-0 z-10 bg-raise px-5 py-4 font-semibold text-fg/70">Industry</th>
                  {CATEGORIES.map((c) => (
                    <th key={c.slug} className="px-2 py-4 text-center">
                      <a href={`/platform/${c.slug}`} className="inline-flex flex-col items-center gap-1 text-[11px] font-semibold text-fg/60 transition hover:text-fg">
                        <span className="grid h-7 w-7 place-items-center rounded-lg" style={{ background: col(c.tone, 0.14), color: col(c.tone) }}>
                          <c.icon className="h-3.5 w-3.5" />
                        </span>
                        {c.short}
                      </a>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {INDUSTRIES_FULL.map((ind) => {
                  const fam = new Set(familiesFor(ind).map((c) => c.slug));
                  return (
                    <tr key={ind.slug} className="border-b border-line/5 transition hover:bg-line/[0.03]">
                      <td className="sticky left-0 z-10 bg-raise px-5 py-3">
                        <a href={`/solutions/${ind.slug}`} className="flex items-center gap-2 font-medium text-fg/85 hover:text-fg">
                          <ind.icon className="h-4 w-4 shrink-0" style={{ color: col(ind.tone) }} />
                          {ind.name}
                        </a>
                      </td>
                      {CATEGORIES.map((c) => (
                        <td key={c.slug} className="px-2 py-3 text-center">
                          {fam.has(c.slug) ? (
                            <span className="mx-auto grid h-6 w-6 place-items-center rounded-full" style={{ background: col(c.tone, 0.16), color: col(c.tone) }}>
                              <Check className="h-3.5 w-3.5" strokeWidth={3} />
                            </span>
                          ) : (
                            <span className="mx-auto block h-1.5 w-1.5 rounded-full bg-line/15" />
                          )}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <CtaPanel />
      </div>
    </main>
  );
}

function IndustryCard({ ind, delay }: { ind: Industry; delay: number }) {
  const fams = familiesFor(ind);
  return (
    <motion.a
      href={`/solutions/${ind.slug}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay, ease: EASE }}
      className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border p-6 transition duration-500 hover:-translate-y-1"
      style={{ background: `linear-gradient(160deg, ${col(ind.tone, 0.14)}, ${col(ind.tone, 0.02)} 65%)`, borderColor: col(ind.tone, 0.2) }}
    >
      <div className="flex items-center justify-between">
        <span className="grid h-11 w-11 place-items-center rounded-2xl transition group-hover:scale-110" style={{ background: col(ind.tone, 0.18), color: col(ind.tone) }}>
          <ind.icon className="h-5 w-5" />
        </span>
        <span className="text-xs font-semibold text-fg/60">{ind.plays.length} plays</span>
      </div>
      <h3 className="mt-5 font-display text-xl font-bold leading-tight text-fg">{ind.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-fg/60">{ind.short}</p>
      <div className="mt-5 flex flex-wrap gap-1.5">
        {fams.map((c) => (
          <span key={c.slug} className="inline-flex items-center gap-1 rounded-full border border-line/10 bg-raise/60 px-2 py-0.5 text-[11px] font-medium text-fg/65">
            <c.icon className="h-3 w-3" style={{ color: col(c.tone) }} />
            {c.short}
          </span>
        ))}
      </div>
      <span className="mt-auto flex items-center gap-1.5 pt-6 text-sm font-semibold text-fg transition group-hover:gap-2.5">
        See solutions <ArrowRight className="h-4 w-4" />
      </span>
    </motion.a>
  );
}

function CtaPanel() {
  return (
    <section className="bt-on-dark relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#070B10] px-6 py-14 text-center text-white sm:px-12 sm:py-20">
      <div className="pointer-events-none absolute left-1/2 top-[calc(100%-110px)] aspect-square w-[260%] -translate-x-1/2 rounded-full border-t-2 border-[#6E9BFF]/60 shadow-[0_-40px_140px_-10px_rgba(70,120,255,0.55)] sm:w-[170%] lg:w-[130%]" />
      <h2 className="relative font-display text-3xl font-bold tracking-tight sm:text-5xl">
        Don&apos;t see your industry? <span className="bt-grad-text">We&apos;ll build it.</span>
      </h2>
      <p className="relative mx-auto mt-4 max-w-xl text-white/60">Tell us who you want to reward, pay or engage - we&apos;ll map the right products for your business.</p>
      <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Magnetic>
          <a href="/demo" className="flex items-center gap-2 rounded-full bg-volt px-7 py-4 font-display font-bold text-coal">
            Book a demo <ArrowRight className="h-5 w-5" />
          </a>
        </Magnetic>
        <a href="/platform" className="rounded-full border border-white/20 px-7 py-4 font-display font-semibold text-white transition hover:bg-white/10">
          Explore products
        </a>
      </div>
    </section>
  );
}

/* ================================================================== */
/* /solutions/[slug] - one industry                                    */
/* ================================================================== */
export function IndustryView({ slug }: { slug: string }) {
  const ind = INDUSTRIES_FULL.find((i) => i.slug === slug)!;
  const fams = familiesFor(ind);
  const others = INDUSTRIES_FULL.filter((i) => i.slug !== ind.slug).slice(0, 6);

  return (
    <main className="relative overflow-x-clip">
      {/* hero */}
      <section className="relative overflow-hidden pb-14 pt-36 sm:pt-40">
        <Backdrop tone={ind.tone} />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <nav className="flex items-center gap-2 text-xs text-fg/65">
            <a href="/solutions" className="hover:text-fg">Solutions</a>
            <span>/</span>
            <span className="text-fg/70">{ind.name}</span>
          </nav>
          <div className="mt-6 grid items-end gap-10 lg:grid-cols-[1.25fr_0.75fr]">
            <div>
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em]" style={{ color: col(ind.tone), background: col(ind.tone, 0.1), borderColor: col(ind.tone, 0.25) }}>
                  <ind.icon className="h-3.5 w-3.5" />
                  {ind.name}
                </span>
              </Reveal>
              <Reveal delay={0.05}>
                <h1 className="mt-6 font-display text-4xl font-bold leading-[1.06] tracking-[-0.025em] text-fg sm:text-[3.4rem]">{ind.headline}</h1>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-fg/65 sm:text-lg">{ind.intro}</p>
              </Reveal>
              <Reveal delay={0.15} className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Magnetic>
                  <a href="#talk" className="flex items-center justify-center gap-2 rounded-full bg-volt px-7 py-4 font-display font-bold text-coal">
                    Talk to an expert <ArrowRight className="h-5 w-5" />
                  </a>
                </Magnetic>
                <a href="#plays" className="bt-grad-border flex items-center justify-center rounded-full bg-raise/50 px-7 py-4 font-display font-semibold text-fg backdrop-blur">
                  See the plays
                </a>
              </Reveal>
            </div>
            <Reveal delay={0.2}>
              <div className="rounded-3xl border border-line/10 bg-raise/70 p-6 backdrop-blur">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-fg/65">
                  <Users className="h-4 w-4" /> Who you reach
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {ind.audiences.map((a) => (
                    <span key={a} className="rounded-xl px-3 py-2.5 text-sm font-medium text-fg/80" style={{ background: col(ind.tone, 0.1) }}>
                      {a}
                    </span>
                  ))}
                </div>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-fg/65">Products in play</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {fams.map((c) => (
                    <a key={c.slug} href={`/platform/${c.slug}`} className="inline-flex items-center gap-1 rounded-full border border-line/10 px-2.5 py-1 text-[11px] font-medium text-fg/70 hover:text-fg">
                      <c.icon className="h-3 w-3" style={{ color: col(c.tone) }} /> {c.short}
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <SubNav
        tone={ind.tone}
        items={[
          { id: "challenges", label: "Challenges" },
          { id: "plays", label: "Use cases" },
          { id: "talk", label: "Talk to us" },
        ]}
      />

      {/* challenges */}
      <section id="challenges" className="bt-anchor mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionHead eyebrow="The challenge" title="The problems we solve first" tone={ind.tone} />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {ind.challenges.map((ch, i) => (
            <Reveal key={ch.title} delay={i * 0.08}>
              <div className="h-full rounded-3xl border border-line/10 bg-raise p-6">
                <span className="font-display text-sm font-bold" style={{ color: col(ind.tone) }}>0{i + 1}</span>
                <h3 className="mt-3 font-display text-lg font-semibold text-fg">{ch.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg/60">{ch.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* plays */}
      <section id="plays" className="bt-anchor mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <SectionHead eyebrow="Use cases" title={`${ind.plays.length} ways Budgetree works for ${ind.name}`} desc="Each one runs on a Budgetree product - open it for the full details." tone={ind.tone} />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ind.plays.map((p, i) => {
            const ref = productRef(p.product)!;
            return (
              <motion.a
                key={p.title}
                href={ref.href}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.07, ease: EASE }}
                className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line/10 bg-raise p-2 transition hover:border-line/25"
              >
                <div className="relative h-36 overflow-hidden rounded-[1.35rem]" style={{ background: `linear-gradient(160deg, ${col(ref.cat.tone, 0.18)}, ${col(ref.cat.tone, 0.04)} 70%)` }}>
                  <div className="absolute left-1/2 top-1/2 h-[144px] w-[260px]" style={{ transform: "translate(-50%,-50%) scale(0.95)" }}>
                    <Scene3D slug={p.product} tone={ref.cat.tone} bare />
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold" style={{ background: col(ref.cat.tone, 0.12), color: col(ref.cat.tone) }}>
                    <ref.offering.icon className="h-3 w-3" /> {ref.offering.name}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-fg">{p.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-fg/60">{p.desc}</p>
                  <span className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-fg transition group-hover:gap-2.5">
                    Explore {ref.offering.name} <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </motion.a>
            );
          })}
        </div>
      </section>

      {/* talk */}
      <section id="talk" className="bt-anchor mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <LeadForm product={`${ind.name} solutions`} tone={ind.tone} />
      </section>

      {/* other industries */}
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-2xl font-bold tracking-tight text-fg sm:text-3xl">More industries</h2>
          <a href="/solutions" className="flex items-center gap-1.5 text-sm font-semibold text-fg/70 hover:text-fg">
            All industries <ArrowRight className="h-4 w-4" />
          </a>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((o) => (
            <a key={o.slug} href={`/solutions/${o.slug}`} className={cn("group flex min-w-0 items-center gap-3 rounded-2xl border border-line/10 bg-raise p-4 transition hover:border-line/25")}>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl" style={{ background: col(o.tone, 0.14), color: col(o.tone) }}>
                <o.icon className="h-5 w-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-semibold text-fg">{o.name}</span>
                <span className="block truncate text-xs text-fg/65">{o.short}</span>
              </span>
              <ArrowRight className="h-4 w-4 text-fg/60 transition group-hover:translate-x-1 group-hover:text-fg" />
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
