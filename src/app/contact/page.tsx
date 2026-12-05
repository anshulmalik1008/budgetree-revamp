"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Building2, CalendarCheck, Check, Handshake, LifeBuoy, Loader2, Mail, MapPin, Megaphone, Phone, Send, TrendingUp, User, type LucideIcon } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { EASE, Reveal, cn } from "@/components/ui";
import { CONTACT, Field, INDUSTRY_NAMES, INTERESTS, ROLES, SelectField, TrustRow, fieldCls, interestFor, isPersonalEmail, phoneError } from "@/components/LeadKit";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const COUNTRIES = ["India", "United Arab Emirates", "Singapore", "United Kingdom", "United States", "Other"];

type Topic = { key: string; label: string; icon: LucideIcon; prompt: string };
const TOPICS: Topic[] = [
  { key: "sales", label: "Sales enquiry", icon: TrendingUp, prompt: "What would you like to launch? Audience, scale and timeline help." },
  { key: "support", label: "Client support", icon: LifeBuoy, prompt: "Tell us your registered company, the portal or product, and what went wrong." },
  { key: "partner", label: "Partnership", icon: Handshake, prompt: "Who are you and what kind of partnership do you have in mind?" },
  { key: "other", label: "Media & other", icon: Megaphone, prompt: "How can we help?" },
];

const ROUTES = [
  { icon: TrendingUp, k: "Talk to sales", t: CONTACT.sales, s: "Pricing, proposals and demos for loyalty, rewards, gifting, payouts, APIs and software.", href: `mailto:${CONTACT.sales}` },
  { icon: LifeBuoy, k: "Client support", t: CONTACT.support, s: "Already running a programme with us? Our support desk picks it up from here.", href: `mailto:${CONTACT.support}` },
  { icon: Phone, k: "Call us", t: CONTACT.phone, s: "Speak to the Budgetree team directly.", href: CONTACT.phoneHref },
];

export default function ContactPage() {
  const [topic, setTopic] = useState("sales");
  const [f, setF] = useState({ name: "", email: "", phone: "", company: "", role: "", industry: "", solution: "", country: "India", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "busy" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const set = (k: keyof typeof f) => (v: string) => {
    setF((x) => ({ ...x, [k]: v }));
    setErrors((e) => ({ ...e, [k]: "" }));
  };
  const current = TOPICS.find((t) => t.key === topic)!;

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const t = q.get("topic");
    if (t && TOPICS.some((x) => x.key === t)) setTopic(t);
    const pick = interestFor(q.get("interest") || q.get("product"));
    if (pick) setF((x) => ({ ...x, solution: pick }));
  }, []);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "busy") return;
    if (new FormData(e.currentTarget).get("website")) return; // bot trap
    const errs: Record<string, string> = {};
    if (f.name.trim().length < 2) errs.name = "Please share your name.";
    if (!EMAIL.test(f.email.trim())) errs.email = "Please enter a valid email.";
    const pe = phoneError(f.phone, false);
    if (pe) errs.phone = pe;
    if (f.message.trim().length < 5) errs.message = "Please add a short message.";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setError("");
    setStatus("busy");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...f, topic: current.label }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || "Could not send. Please email sales@budgetree.in.");
      setStatus("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Please try again.");
      setStatus("error");
    }
  }

  return (
    <main className="overflow-x-clip">
      {/* Hero + routes */}
      <section className="relative pb-14 pt-32 sm:pt-40">
        <div className="dot-grid pointer-events-none absolute inset-x-0 top-0 h-[620px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <motion.span initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }} className="bt-pill">
              <span className="h-1.5 w-1.5 rounded-full bg-current" /> Contact Budgetree
            </motion.span>
            <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.08, ease: EASE }} className="mt-5 font-display text-[2.5rem] font-bold leading-[1.02] tracking-[-0.02em] text-fg sm:text-6xl">
              Let&apos;s talk about <span className="bt-grad-text">what you&apos;re building.</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.16, ease: EASE }} className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-fg/65 sm:text-lg">
              Questions about a programme, a proposal, an integration or an existing account - pick the fastest way to reach us.
            </motion.p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {ROUTES.map((r, i) => (
              <Reveal key={r.k} delay={0.08 * i}>
                <a href={r.href} className="group relative flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-line/10 bg-raise p-6 transition duration-300 hover:-translate-y-1 hover:border-electric/40 hover:shadow-card">
                  <span className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-electric/10 blur-2xl transition duration-500 group-hover:bg-cyan/20" />
                  <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-electric to-cyan text-white shadow-[0_10px_30px_-12px_rgba(37,99,235,.8)]">
                    <r.icon className="h-5 w-5" />
                  </span>
                  <p className="relative mt-5 text-xs font-bold uppercase tracking-[0.16em] text-fg/65">{r.k}</p>
                  <p className="relative mt-1.5 break-all font-display text-lg font-bold text-fg sm:text-xl">{r.t}</p>
                  <p className="relative mt-2 text-sm leading-relaxed text-fg/60">{r.s}</p>
                  <ArrowUpRight className="absolute right-6 top-6 h-5 w-5 text-fg/65 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-electric" />
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Form + side */}
      <section className="pb-24">
        <div className="mx-auto grid max-w-7xl items-start gap-6 px-4 sm:px-6 lg:grid-cols-[1.25fr_0.75fr]">
          <Reveal>
            <div className="bt-grad-border relative rounded-[2rem] bg-raise p-5 shadow-card sm:p-8">
              <AnimatePresence mode="wait">
                {status === "done" ? (
                  <motion.div key="ok" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="flex min-h-[460px] flex-col items-center justify-center text-center">
                    <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 14 }} className="grid h-20 w-20 place-items-center rounded-full bg-volt shadow-glow">
                      <Check className="h-10 w-10 text-coal" strokeWidth={3} />
                    </motion.span>
                    <h2 className="mt-6 font-display text-3xl font-bold text-fg">Message received.</h2>
                    <p className="mx-auto mt-3 max-w-sm text-fg/60">
                      Thanks, {f.name.trim().split(" ")[0]}. The right person at Budgetree will reply to <span className="font-semibold text-fg">{f.email}</span> within one business day.
                    </p>
                    <button onClick={() => { setStatus("idle"); setF((x) => ({ ...x, message: "" })); }} className="mt-7 text-sm font-semibold text-fg/65 underline-offset-4 hover:text-fg hover:underline">
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={submit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <h2 className="font-display text-2xl font-bold text-fg sm:text-[1.7rem]">Send us a message</h2>
                    <p className="mt-1.5 text-sm text-fg/70">What is it about?</p>
                    <div role="tablist" className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {TOPICS.map((t) => (
                        <button
                          key={t.key}
                          type="button"
                          role="tab"
                          aria-selected={topic === t.key}
                          onClick={() => setTopic(t.key)}
                          className={cn(
                            "relative flex items-center gap-2 rounded-2xl border px-3 py-3 text-left text-[13px] font-semibold transition",
                            topic === t.key ? "border-electric bg-electric/10 text-fg" : "border-line/15 bg-base/60 text-fg/60 hover:border-electric/40 hover:text-fg"
                          )}
                        >
                          <t.icon className={cn("h-4 w-4 shrink-0", topic === t.key ? "text-electric" : "text-fg/60")} />
                          {t.label}
                        </button>
                      ))}
                    </div>

                    <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
                      <Field label="Full name" icon={User} error={errors.name}>
                        <input autoComplete="name" value={f.name} onChange={(e) => set("name")(e.target.value)} placeholder="Full name" className={fieldCls} />
                      </Field>
                      <Field label="Work email" icon={Mail} error={errors.email} hint={f.email && isPersonalEmail(f.email) && topic === "sales" ? "A work email helps us route you faster." : undefined}>
                        <input type="email" autoComplete="email" value={f.email} onChange={(e) => set("email")(e.target.value)} placeholder="you@company.com" className={fieldCls} />
                      </Field>
                      <Field label="Mobile (optional)" icon={Phone} error={errors.phone}>
                        <input type="tel" inputMode="tel" autoComplete="tel" value={f.phone} onChange={(e) => set("phone")(e.target.value)} placeholder="+91 98765 43210" className={fieldCls} />
                      </Field>
                      <Field label="Company" icon={Building2}>
                        <input autoComplete="organization" value={f.company} onChange={(e) => set("company")(e.target.value)} placeholder="Company name" className={fieldCls} />
                      </Field>
                      <AnimatePresence initial={false}>
                        {topic === "sales" && (
                          <motion.div key="sales" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid gap-3.5 sm:col-span-2 sm:grid-cols-2">
                            <SelectField label="Interested in" value={f.solution} onChange={set("solution")} options={INTERESTS} placeholder="Select an area" />
                            <SelectField label="Industry" value={f.industry} onChange={set("industry")} options={INDUSTRY_NAMES} placeholder="Select your industry" />
                            <SelectField label="Your role" value={f.role} onChange={set("role")} options={ROLES} placeholder="Select your role" />
                            <SelectField label="Country" value={f.country} onChange={set("country")} options={COUNTRIES} />
                          </motion.div>
                        )}
                      </AnimatePresence>
                      <Field label="Message" error={errors.message} className="sm:col-span-2">
                        <textarea rows={4} value={f.message} onChange={(e) => set("message")(e.target.value)} placeholder={current.prompt} className={cn(fieldCls, "resize-none pt-7 placeholder:text-fg/65")} />
                      </Field>
                    </div>
                    <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
                    {status === "error" && <p className="mt-4 text-sm font-semibold text-red-500">{error}</p>}
                    <div className="mt-6 flex flex-col-reverse items-stretch gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-xs leading-relaxed text-fg/65 sm:max-w-xs">
                        We reply within one business day. Your details are used only to respond - see our <a href="/privacypolicy" className="underline underline-offset-2">privacy policy</a>.
                      </p>
                      <button type="submit" disabled={status === "busy"} className="group flex h-[52px] shrink-0 items-center justify-center gap-2 rounded-full bg-volt px-8 text-[15px] font-bold text-coal shadow-glow transition hover:brightness-95 disabled:opacity-60">
                        {status === "busy" ? <><Loader2 className="h-5 w-5 animate-spin" /> Sending...</> : <>Send message <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" /></>}
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>

          <div className="grid gap-6">
            <Reveal delay={0.08}>
              <div className="bt-on-dark relative overflow-hidden rounded-[2rem] bg-[#070B10] p-6 text-white sm:p-8">
                <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-electric/30 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-24 -left-10 h-56 w-56 rounded-full bg-cyan/20 blur-3xl" />
                <CalendarCheck className="relative h-7 w-7 text-[#CDFB47]" />
                <h3 className="relative mt-4 font-display text-2xl font-bold">Prefer a live walkthrough?</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-white/65">Pick a 20-minute slot and we&apos;ll show you the products that fit your business.</p>
                <a href="/demo" className="relative mt-6 inline-flex items-center gap-2 rounded-full bg-[#CDFB47] px-5 py-3 text-sm font-bold text-[#0B1611] transition hover:brightness-95">
                  Book a demo <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <div className="rounded-[2rem] border border-line/10 bg-raise p-6 sm:p-7">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-electric">Head office</p>
                <p className="mt-3 flex items-start gap-2.5 text-[15px] font-semibold text-fg">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-electric" /> Budgetree Technology Pvt. Ltd., Greater Noida, Uttar Pradesh, India
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {CONTACT.social.map((s) => (
                    <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-line/15 px-3.5 py-1.5 text-[13px] font-semibold text-fg/70 transition hover:border-electric/40 hover:text-fg">
                      {s.name} <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
                <div className="mt-6 border-t border-line/10 pt-6">
                  <TrustRow />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
