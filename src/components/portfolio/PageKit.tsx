"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, CheckCircle2, Loader2, Minus, Plus } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import type { Faq, Stat, UseCase } from "@/data/portfolioDetails";
import { EASE, Reveal, cn } from "../ui";
import { bright, col } from "../shared";
import { Field, ROLES, SelectField, fieldCls, phoneError } from "@/components/LeadKit";

/* Building blocks shared by the /platform pages */

export function SubNav({ items, tone }: { items: Array<{ id: string; label: string }>; tone: string }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    items.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [items]);

  return (
    <div className="bt-sticky-head sticky z-30 border-y border-line/10 bg-base/95 shadow-[0_8px_24px_-18px_rgba(0,0,0,0.35)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 [scrollbar-width:none] sm:px-6">
        {items.map((i) => (
          <a
            key={i.id}
            href={`#${i.id}`}
            onClick={(e) => {
              const el = document.getElementById(i.id);
              if (!el) return;
              e.preventDefault();
              const bar = (e.currentTarget.closest(".bt-sticky-head") as HTMLElement | null)?.offsetHeight ?? 52;
              const css = getComputedStyle(document.documentElement);
              const zoom = parseFloat(css.zoom || "1") || 1;
              const head = parseFloat(css.getPropertyValue("--bt-head-full")) || 72;
              // rect and scrollY share units; bar/header sizes are CSS px, so
              // scale them by the page zoom used on large screens
              const y = el.getBoundingClientRect().top + window.scrollY;
              // Scrolling down hides the header, scrolling up brings it back
              const offset = ((y > window.scrollY ? 0 : head) + bar + 8) * zoom;
              window.scrollTo({ top: Math.max(0, y - offset), behavior: "smooth" });
              history.replaceState(null, "", `#${i.id}`);
              setActive(i.id);
            }}
            className={cn(
              "relative shrink-0 px-3 py-3.5 text-sm font-medium transition",
              active === i.id ? "text-fg" : "text-fg/65 hover:text-fg/80"
            )}
          >
            {i.label}
            {active === i.id && (
              <motion.span
                layoutId="subnav-line"
                className="absolute inset-x-2 bottom-0 h-0.5 rounded-full"
                style={{ background: col(tone) }}
                transition={{ type: "spring", stiffness: 400, damping: 34 }}
              />
            )}
          </a>
        ))}
      </div>
    </div>
  );
}

export function SectionHead({ eyebrow, title, desc, tone, center }: { eyebrow: string; title: string; desc?: string; tone: string; center?: boolean }) {
  return (
    <div className={cn("max-w-3xl", center && "mx-auto text-center")}>
      <Reveal>
        <span
          className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] sm:text-[11px]"
          style={{ color: col(tone), background: col(tone, 0.1), borderColor: col(tone, 0.25) }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-current" />
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="mt-4 text-3xl font-bold leading-[1.1] tracking-[-0.02em] text-fg sm:text-[2.7rem]">{title}</h2>
      </Reveal>
      {desc && (
        <Reveal delay={0.1}>
          <p className="mt-4 text-[15px] leading-relaxed text-fg/60">{desc}</p>
        </Reveal>
      )}
    </div>
  );
}

export function StatsRow({ stats, tone }: { stats: Stat[]; tone: string }) {
  return (
    <div className="grid divide-y divide-line/10 overflow-hidden rounded-3xl border border-line/10 bg-raise sm:grid-cols-3 sm:divide-x sm:divide-y-0">
      {stats.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1, duration: 0.6, ease: EASE }}
          className="group relative p-6 sm:p-8"
        >
          <span
            className="pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100"
            style={{ background: `radial-gradient(400px circle at 50% 120%, ${col(tone, 0.12)}, transparent 70%)` }}
          />
          <p className="relative text-4xl font-bold tracking-tight text-fg sm:text-5xl">{s.value}</p>
          <p className="relative mt-2 text-sm text-fg/70">{s.label}</p>
        </motion.div>
      ))}
    </div>
  );
}

export function CapabilityCloud({ items, tone }: { items: string[]; tone: string }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((c, i) => (
        <motion.span
          key={c}
          initial={{ opacity: 0, scale: 0.85, y: 8 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.035, type: "spring", stiffness: 300, damping: 22 }}
          whileHover={{ y: -3 }}
          className="inline-flex items-center gap-2 rounded-full border border-line/15 bg-raise px-4 py-2 text-sm font-medium text-fg/80"
        >
          <span className="grid h-4 w-4 place-items-center rounded-full" style={{ background: col(tone, 0.2), color: col(tone) }}>
            <Check className="h-2.5 w-2.5" strokeWidth={3} />
          </span>
          {c}
        </motion.span>
      ))}
    </div>
  );
}

/* Juspay-style flip cards: front = title, back = detail */
export function UseCaseCards({ items, tone }: { items: UseCase[]; tone: string }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((u, i) => (
        <Reveal key={u.title} delay={i * 0.06}>
          <div className="group h-56 [perspective:1200px]">
            <div className="relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] group-focus-within:[transform:rotateY(180deg)]">
              <div className="absolute inset-0 flex flex-col justify-between rounded-3xl border border-line/10 bg-raise p-6 [backface-visibility:hidden]">
                <div className="flex items-start justify-between">
                  <span className="text-5xl font-bold text-fg/[0.07]">0{i + 1}</span>
                  {u.tag && (
                    <span className="rounded-full px-2.5 py-1 text-[11px] font-semibold" style={{ background: col(tone, 0.12), color: col(tone) }}>
                      {u.tag}
                    </span>
                  )}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-fg">{u.title}</h3>
                  <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-fg/65">
                    Hover to see how <ArrowRight className="h-3 w-3" />
                  </p>
                </div>
              </div>
              <div
                tabIndex={0}
                className="absolute inset-0 flex flex-col justify-center rounded-3xl p-6 text-coal [backface-visibility:hidden] [transform:rotateY(180deg)]"
                style={{ background: bright(tone) }}
              >
                <h3 className="text-lg font-semibold">{u.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-coal/80">{u.desc}</p>
              </div>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function FaqList({ items, tone }: { items: Faq[]; tone: string }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="divide-y divide-line/10 overflow-hidden rounded-3xl border border-line/10 bg-raise">
      {items.map((f, i) => {
        const on = open === i;
        return (
          <div key={f.q}>
            <button
              onClick={() => setOpen(on ? -1 : i)}
              aria-expanded={on}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition hover:bg-line/[0.03]"
            >
              <span className="text-[15px] font-semibold text-fg">{f.q}</span>
              <span
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full transition"
                style={{ background: on ? bright(tone) : col("line", 0.08), color: on ? "#0B0F0E" : col("fg", 0.6) }}
              >
                {on ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              </span>
            </button>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-6 text-sm leading-relaxed text-fg/65">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

/* Inline "Talk to us" form used on every product and industry page, posts to /api/contact */
export function LeadForm({ product, tone }: { product: string; tone: string }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [err, setErr] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [role, setRole] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (fd.get("website")) return; // honeypot
    const v = (k: string) => String(fd.get(k) || "").trim();
    const errs: Record<string, string> = {};
    if (v("name").length < 2) errs.name = "Please share your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email"))) errs.email = "Please enter a valid email.";
    const pe = phoneError(v("phone"));
    if (pe) errs.phone = pe;
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setState("sending");
    setErr("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: v("name"),
          email: v("email"),
          phone: v("phone"),
          company: v("company"),
          role,
          topic: "Sales enquiry",
          solution: product,
          message: v("message") || `Interested in ${product}`,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || "Could not send. Please email sales@budgetree.in.");
      setState("done");
    } catch (x) {
      setErr(x instanceof Error ? x.message : "Please try again.");
      setState("error");
    }
  }

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-line/10 bg-raise">
      <div className="grid lg:grid-cols-[1fr_1.15fr]">
        <div className="relative overflow-hidden p-7 sm:p-10" style={{ background: col(tone, 0.1) }}>
          <motion.div
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full"
            style={{ background: `radial-gradient(circle, ${col(tone, 0.35)}, transparent 70%)` }}
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 6, repeat: Infinity }}
          />
          <p className="relative text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: col(tone) }}>
            Talk to us
          </p>
          <h2 className="relative mt-3 text-3xl font-bold leading-tight text-fg">Let&apos;s plan your {product} rollout.</h2>
          <ul className="relative mt-6 space-y-3 text-sm text-fg/70">
            {["A product specialist replies within one business day", "Walkthrough set up for your industry", "Sandbox, API docs or a proposal on request"].map((t) => (
              <li key={t} className="flex gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: col(tone) }} /> {t}
              </li>
            ))}
          </ul>
          <div className="relative mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-fg/60">
            <a href={`/demo?product=${encodeURIComponent(product)}`} className="inline-flex items-center gap-1.5 font-semibold text-fg underline-offset-4 hover:underline">
              Book a live demo instead <ArrowRight className="h-3.5 w-3.5" />
            </a>
            <a href="mailto:sales@budgetree.in" className="font-semibold text-fg/70 underline-offset-4 hover:underline">sales@budgetree.in</a>
          </div>
        </div>
        <div className="p-5 sm:p-10">
          <AnimatePresence mode="wait">
            {state === "done" ? (
              <motion.div key="ok" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex h-full flex-col items-center justify-center py-10 text-center">
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 14 }}
                  className="grid h-16 w-16 place-items-center rounded-full text-coal"
                  style={{ background: bright(tone) }}
                >
                  <Check className="h-8 w-8" strokeWidth={3} />
                </motion.span>
                <p className="mt-5 text-xl font-semibold text-fg">Thank you - we&apos;ll be in touch shortly.</p>
                <p className="mt-2 text-sm text-fg/70">Our team will reach out within one business day.</p>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={submit} noValidate className="grid gap-3.5 sm:grid-cols-2">
                <Field label="Full name" error={errors.name}>
                  <input name="name" autoComplete="name" placeholder="Full name" className={fieldCls} />
                </Field>
                <Field label="Work email" error={errors.email}>
                  <input name="email" type="email" autoComplete="email" placeholder="you@company.com" className={fieldCls} />
                </Field>
                <Field label="Mobile" error={errors.phone}>
                  <input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91 98765 43210" className={fieldCls} />
                </Field>
                <Field label="Company">
                  <input name="company" autoComplete="organization" placeholder="Company" className={fieldCls} />
                </Field>
                <SelectField label="Your role" value={role} onChange={setRole} options={ROLES} placeholder="Select your role" className="sm:col-span-2" />
                <Field label="What would you like to launch? (optional)" className="sm:col-span-2">
                  <textarea name="message" rows={3} placeholder="Audience, scale, timeline..." className={cn(fieldCls, "resize-none pt-7 placeholder:text-fg/65")} />
                </Field>
                <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
                {err && <p className="text-sm font-semibold text-red-500 sm:col-span-2">{err}</p>}
                <button
                  disabled={state === "sending"}
                  className="group inline-flex h-[52px] items-center justify-center gap-2 rounded-full bg-volt px-6 text-sm font-bold text-coal shadow-glow transition hover:brightness-95 disabled:opacity-60 sm:col-span-2"
                >
                  {state === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                  {state === "sending" ? "Sending..." : "Request a callback"}
                  {state !== "sending" && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />}
                </button>
                <p className="text-xs text-fg/65 sm:col-span-2">
                  By submitting, you agree to be contacted by the Budgetree team. See our{" "}
                  <a href="/privacypolicy" className="underline">privacy policy</a>.
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/* Animated horizontal stepper with a drawing progress line */
export function Stepper({ steps, tone }: { steps: Array<{ title: string; desc: string }>; tone: string }) {
  return (
    <div className="relative">
      <div className="absolute left-0 right-0 top-6 hidden h-px bg-line/15 lg:block" />
      <motion.div
        className="absolute left-0 top-6 hidden h-px origin-left lg:block"
        style={{ background: col(tone), width: "100%" }}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease: EASE }}
      />
      <div className="grid gap-8 lg:grid-cols-4">
        {steps.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25 + i * 0.25, duration: 0.6, ease: EASE }}
            className="relative"
          >
            <span
              className="relative z-10 grid h-12 w-12 place-items-center rounded-2xl text-[15px] font-bold text-coal shadow-card"
              style={{ background: bright(tone) }}
            >
              {i + 1}
            </span>
            <h3 className="mt-5 text-lg font-semibold text-fg">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-fg/60">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
