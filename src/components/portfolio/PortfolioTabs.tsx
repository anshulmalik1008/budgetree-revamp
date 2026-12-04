"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { CATEGORIES, offeringHref } from "@/data/portfolio";
import { EASE, Reveal, SectionTag, cn } from "../ui";
import { col } from "../shared";
import CategoryVisual from "./CategoryVisual";

const CYCLE_MS = 9000;

/* Razorpay-style "pick your job" tabs: 01-08 on the left,
   live panel with offerings + animated product mockup on the right. */
export default function PortfolioTabs() {
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [desktop, setDesktop] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { margin: "-30% 0px -30% 0px" });
  const cat = CATEGORIES[active];
  // Auto-advance only on desktop, only while the section is on screen
  const paused = hovering || !inView || !desktop;

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    const sync = () => setDesktop(mq.matches);
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);

  // Keep the active tab centred in the horizontal rail on small screens
  useEffect(() => {
    const rail = railRef.current;
    const btn = rail?.children[active] as HTMLElement | undefined;
    if (!rail || !btn || rail.scrollWidth <= rail.clientWidth) return;
    rail.scrollTo({ left: btn.offsetLeft - rail.clientWidth / 2 + btn.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  useEffect(() => {
    if (paused) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % CATEGORIES.length), CYCLE_MS);
    return () => window.clearTimeout(id);
  }, [active, paused]);

  return (
    <section ref={sectionRef} id="products" className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 dot-grid opacity-40" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTag index="02" label="The complete portfolio" />
        <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <h2 className="max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight text-fg sm:text-6xl">
              One partner for loyalty, rewards, payments{" "}
              <span className="font-serifit font-normal italic text-acc">and the tech behind them.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-md text-[15px] text-fg/65">
              Nine product lines, built to work alone or together. Pick what your business needs today and plug in more when you grow.
            </p>
          </Reveal>
        </div>

        <div
          className="mt-14 grid gap-6 lg:grid-cols-[300px_1fr]"
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
        >
          {/* Tab rail */}
          <div ref={railRef} className="-mx-4 flex gap-2 overflow-x-auto [scrollbar-width:none] px-4 pb-2 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0">
            {CATEGORIES.map((c, i) => {
              const on = i === active;
              return (
                <button
                  key={c.slug}
                  onClick={() => setActive(i)}
                  className={cn(
                    "group relative flex shrink-0 items-center gap-3 overflow-hidden rounded-2xl border px-4 py-3 text-left transition",
                    on ? "border-line/20 bg-raise shadow-card" : "border-transparent hover:bg-line/5"
                  )}
                >
                  <span className={cn("font-display text-xs font-semibold", on ? "text-acc" : "text-fg/40")}>{c.index}</span>
                  <span
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-lg transition"
                    style={{ background: col(c.tone, on ? 0.18 : 0.08), color: col(c.tone) }}
                  >
                    <c.icon className="h-4 w-4" />
                  </span>
                  <span className={cn("whitespace-nowrap text-sm font-semibold", on ? "text-fg" : "text-fg/65")}>{c.job}</span>
                  {on && !paused && (
                    <motion.span
                      key={`bar-${active}`}
                      className="absolute bottom-0 left-0 h-[2px] bg-acc"
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: CYCLE_MS / 1000, ease: "linear" }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Panel */}
          <div className="relative min-h-[560px] overflow-hidden rounded-[2rem] border border-line/10 bg-raise/60 p-6 backdrop-blur sm:p-10">
            <div
              className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full transition-colors duration-700"
              style={{ background: `radial-gradient(circle, ${col(cat.tone, 0.18)} 0%, transparent 70%)` }}
            />
            <AnimatePresence mode="wait">
              <motion.div
                key={cat.slug}
                initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -16, filter: "blur(6px)" }}
                transition={{ duration: 0.5, ease: EASE }}
                className="relative grid gap-10 xl:grid-cols-[1.05fr_1fr]"
              >
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: col(cat.tone) }}>
                    {cat.index} · {cat.eyebrow}
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-bold leading-tight text-fg sm:text-3xl">{cat.headline}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-fg/65">{cat.desc}</p>

                  <div className="mt-6 grid gap-2 sm:grid-cols-2">
                    {cat.offerings.map((o, i) => (
                      <motion.a
                        key={o.slug}
                        href={offeringHref(cat.slug, o.slug)}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.08 + i * 0.05, duration: 0.4 }}
                        className="group flex items-start gap-3 rounded-xl border border-line/10 bg-base/40 p-3 transition hover:-translate-y-0.5 hover:border-line/25 hover:bg-base/70"
                      >
                        <o.icon className="mt-0.5 h-4 w-4 shrink-0" style={{ color: col(cat.tone) }} />
                        <span className="min-w-0">
                          <span className="flex items-center gap-1 text-sm font-semibold text-fg">
                            {o.name}
                            <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" />
                          </span>
                          <span className="mt-0.5 block text-xs leading-snug text-fg/55">{o.short}</span>
                        </span>
                      </motion.a>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href={`/platform/${cat.slug}`}
                      className="group inline-flex items-center gap-2 rounded-full bg-volt px-5 py-2.5 text-sm font-bold text-coal transition hover:bg-paper"
                    >
                      Explore {cat.name} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </a>
                    <a href="/demo" className="text-sm font-semibold text-fg/70 underline-offset-4 hover:text-fg hover:underline">
                      Talk to sales
                    </a>
                  </div>
                </div>

                <div className="flex flex-col justify-center gap-4">
                  <CategoryVisual slug={cat.slug} />
                  <div className="flex flex-wrap justify-center gap-1.5">
                    {cat.chips.map((chip, i) => (
                      <motion.span
                        key={chip}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 + i * 0.05 }}
                        className="rounded-full border border-line/15 px-3 py-1 text-[11px] font-medium text-fg/65"
                      >
                        {chip}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
