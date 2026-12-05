"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Building2, CalendarCheck, Check, Download, Loader2, Mail, Phone, User } from "lucide-react";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { EASE, Reveal, cn } from "@/components/ui";
import {
  Chips,
  ContactLines,
  Field,
  INDUSTRY_NAMES,
  INTERESTS,
  ROLES,
  SIZES,
  SelectField,
  TrustRow,
  fieldCls,
  interestFor,
  isPersonalEmail,
  phoneError,
} from "@/components/LeadKit";

const SLOTS = ["10:00", "11:30", "13:00", "14:30", "16:00", "17:30"];
const STEPS = ["About you", "What to explore", "Pick a slot"];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Day = { value: string; dow: string; num: string; mon: string };

function nextDays(): Day[] {
  const out: Day[] = [];
  const d = new Date();
  while (out.length < 12) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() === 0) continue; // no Sunday demos
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    out.push({
      value: `${y}-${m}-${dd}`,
      dow: d.toLocaleDateString("en-IN", { weekday: "short" }),
      num: String(d.getDate()),
      mon: d.toLocaleDateString("en-IN", { month: "short" }),
    });
  }
  return out;
}

const EXPECT = [
  { t: "We confirm your slot", d: "A Budgetree specialist calls or emails within one business day." },
  { t: "20-minute live walkthrough", d: "Only the products you pick, shown the way your industry would use them." },
  { t: "Your next step, your call", d: "Sandbox access, API documentation or a written proposal - whatever helps you decide." },
];


function PitchDetails() {
  return (
    <>
                  <Reveal delay={0.08}>
                    <ol className="relative mt-9 space-y-6 pl-12">
                      <span className="absolute bottom-3 left-[17px] top-3 w-px bg-gradient-to-b from-electric via-cyan to-transparent" aria-hidden />
                      {EXPECT.map((s, i) => (
                        <li key={s.t} className="relative">
                          <span className="absolute -left-12 top-0 grid h-9 w-9 place-items-center rounded-full border border-electric/30 bg-base text-sm font-bold text-electric">{i + 1}</span>
                          <p className="font-semibold text-fg">{s.t}</p>
                          <p className="mt-1 text-sm leading-relaxed text-fg/60">{s.d}</p>
                        </li>
                      ))}
                    </ol>
                  </Reveal>
                  <Reveal delay={0.12}>
                    <div className="mt-9 grid grid-cols-3 divide-x divide-line/10 rounded-2xl border border-line/10 bg-raise/80 py-4 text-center">
                      {[
                        ["250+", "enterprises"],
                        ["10M+", "rewards delivered"],
                        ["500+", "gift card brands"],
                      ].map(([n, l]) => (
                        <div key={l} className="px-2">
                          <p className="font-display text-2xl font-bold text-fg sm:text-[1.7rem]">{n}</p>
                          <p className="mt-0.5 text-[11px] leading-tight text-fg/65 sm:text-xs">{l}</p>
                        </div>
                      ))}
                    </div>
                  </Reveal>
                  <Reveal delay={0.16}>
                    <div className="mt-5">
                      <TrustRow />
                    </div>
                  </Reveal>
    </>
  );
}

export default function DemoPage() {
  const [days, setDays] = useState<Day[]>([]);
  useEffect(() => setDays(nextDays()), []);

  const [step, setStep] = useState(0);
  const [f, setF] = useState({ name: "", email: "", phone: "", company: "", role: "", size: "", industry: "", notes: "", date: "", slot: "" });
  const [interests, setInterests] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "busy" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const [refId, setRefId] = useState("");
  const set = (k: keyof typeof f) => (v: string) => {
    setF((x) => ({ ...x, [k]: v }));
    setErrors((e) => ({ ...e, [k]: "" }));
  };

  /* preselect an interest when the visitor arrives from a product or industry page */
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const pick = interestFor(q.get("interest") || q.get("product") || q.get("category"));
    if (pick) setInterests([pick]);
    const ind = q.get("industry");
    if (ind && INDUSTRY_NAMES.includes(ind)) setF((x) => ({ ...x, industry: ind }));
  }, []);

  const particles = useMemo(
    () =>
      Array.from({ length: 16 }).map((_, i) => ({
        x: Math.cos((i / 16) * Math.PI * 2) * (90 + (i % 4) * 26),
        y: Math.sin((i / 16) * Math.PI * 2) * (90 + (i % 4) * 26),
        c: ["#CDFB47", "#3ED4E0", "#6E9BFF", "#C9B8FF"][i % 4],
      })),
    []
  );

  function validate(s: number) {
    const e: Record<string, string> = {};
    if (s === 0) {
      if (f.name.trim().length < 2) e.name = "Please share your name.";
      if (!EMAIL.test(f.email.trim())) e.email = "Please enter a valid email.";
      const pe = phoneError(f.phone);
      if (pe) e.phone = pe;
      if (f.company.trim().length < 2) e.company = "Please share your company name.";
    }
    if (s === 1 && interests.length === 0) e.interests = "Pick at least one area.";
    if (s === 2 && (!f.date || !f.slot)) e.slot = "Select a day and a time.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function next() {
    if (validate(step)) setStep((s) => Math.min(2, s + 1));
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (step < 2) return next();
    if (!validate(2) || status === "busy") return;
    setError("");
    setStatus("busy");
    try {
      const res = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...f, interests }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || "Could not book. Please email sales@budgetree.in.");
      setRefId(data.id);
      setStatus("done");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Please try again.");
      setStatus("error");
    }
  }

  const times = () => {
    const [h, m] = f.slot.split(":").map(Number);
    const end = new Date(2000, 0, 1, h, m + 30);
    const pad = (n: number) => String(n).padStart(2, "0");
    const day = f.date.replace(/-/g, "");
    return { start: `${day}T${pad(h)}${pad(m)}00`, end: `${day}T${pad(end.getHours())}${pad(end.getMinutes())}00` };
  };
  const gcalUrl = () => {
    const t = times();
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(`Budgetree demo - ${f.company}`)}&dates=${t.start}/${t.end}&ctz=Asia/Kolkata&details=${encodeURIComponent(`Booking ${refId}. Areas: ${interests.join(", ")}.`)}`;
  };
  function downloadIcs() {
    const t = times();
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Budgetree//Demo//EN", "BEGIN:VEVENT", `UID:${refId}@budgetree.in`, `DTSTAMP:${t.start}`, `DTSTART;TZID=Asia/Kolkata:${t.start}`, `DTEND;TZID=Asia/Kolkata:${t.end}`, `SUMMARY:Budgetree demo - ${f.company}`, `DESCRIPTION:Booking ${refId}. Areas: ${interests.join(", ")}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    a.download = `budgetree-demo-${refId}.ics`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  const dayLabel = (() => {
    const d = days.find((x) => x.value === f.date);
    return d ? `${d.dow}, ${d.num} ${d.mon}` : f.date;
  })();

  return (
    <main className="overflow-x-clip">
      <section className="relative pb-24 pt-32 sm:pt-40">
        <div className="dot-grid pointer-events-none absolute inset-x-0 top-0 h-[640px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <AnimatePresence mode="wait">
            {status === "done" ? (
              <motion.div key="ok" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }} className="mx-auto max-w-2xl text-center">
                <div className="relative mx-auto grid h-28 w-28 place-items-center">
                  {particles.map((p, i) => (
                    <motion.span
                      key={i}
                      className="absolute left-1/2 top-1/2 h-2.5 w-2.5 rounded-full"
                      style={{ background: p.c }}
                      initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                      animate={{ x: p.x, y: p.y, scale: [0, 1, 0.6], opacity: [1, 1, 0] }}
                      transition={{ duration: 1.4, delay: 0.25, ease: EASE }}
                    />
                  ))}
                  <motion.span initial={{ scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.1 }} className="grid h-24 w-24 place-items-center rounded-full bg-volt shadow-glow">
                    <Check className="h-12 w-12 text-coal" strokeWidth={3} />
                  </motion.span>
                </div>
                <h1 className="mt-8 font-display text-4xl font-bold text-fg sm:text-5xl">
                  You&apos;re booked, <span className="bt-grad-text">{f.name.trim().split(" ")[0]}.</span>
                </h1>
                <p className="mt-4 text-fg/60 sm:text-lg">
                  We&apos;ll confirm on <span className="font-semibold text-fg">{f.email}</span> or <span className="font-semibold text-fg">{f.phone}</span> within one business day.
                </p>
                <div className="mx-auto mt-8 grid max-w-md gap-3 rounded-3xl border border-line/10 bg-raise p-6 text-left">
                  {[
                    ["Booking ref", refId],
                    ["When", `${dayLabel} · ${f.slot} IST`],
                    ["Company", f.company + (f.size ? ` (${f.size} people)` : "")],
                    ["Areas", interests.join(", ")],
                  ].map(([k, v]) => (
                    <div key={k} className="flex items-start justify-between gap-4 text-sm">
                      <span className="shrink-0 text-fg/65">{k}</span>
                      <span className="text-right font-bold text-fg">{v}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <a href={gcalUrl()} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full bg-volt px-6 py-3 text-sm font-bold text-coal transition hover:brightness-95">
                    <CalendarCheck className="h-4 w-4" /> Add to Google Calendar
                  </a>
                  <button onClick={downloadIcs} className="flex items-center gap-2 rounded-full border border-line/20 px-6 py-3 text-sm font-bold text-fg transition hover:border-electric/60">
                    <Download className="h-4 w-4" /> Download .ics
                  </button>
                </div>
                <a href="/" className="mt-6 inline-block text-sm font-semibold text-fg/65 underline-offset-4 hover:text-fg hover:underline">
                  Back to home
                </a>
              </motion.div>
            ) : (
              <motion.div key="form" exit={{ opacity: 0, y: -20 }} className="grid items-start gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
                {/* Pitch */}
                <div className="min-w-0">
                  <Reveal>
                    <span className="bt-pill">
                      <CalendarCheck className="h-3.5 w-3.5" /> Free 20-minute demo
                    </span>
                    <h1 className="mt-5 font-display text-[2.5rem] font-bold leading-[1.02] tracking-[-0.02em] text-fg sm:text-6xl">
                      See Budgetree <span className="bt-grad-text">working for your business.</span>
                    </h1>
                    <p className="mt-5 max-w-lg text-base leading-relaxed text-fg/65 sm:text-lg">
                      Loyalty, rewards, gifting, payouts, APIs or custom software - book a slot and we&apos;ll show you exactly the parts that matter to you.
                    </p>
                  </Reveal>
                  <div className="hidden lg:block">
                    <PitchDetails />
                  </div>
                </div>

                {/* Form */}
                <Reveal delay={0.1}>
                  <form onSubmit={submit} noValidate className="bt-grad-border relative rounded-[2rem] bg-raise p-5 shadow-card sm:p-8">
                    {/* progress */}
                    <div className="flex items-center gap-2">
                      {STEPS.map((s, i) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => i < step && setStep(i)}
                          disabled={i > step}
                          className="group min-w-0 flex-1 text-left disabled:cursor-default"
                          aria-current={i === step ? "step" : undefined}
                        >
                          <span className="block h-1.5 overflow-hidden rounded-full bg-line/10">
                            <motion.span className="block h-full rounded-full bg-gradient-to-r from-electric to-cyan" initial={false} animate={{ width: i < step ? "100%" : i === step ? "45%" : "0%" }} transition={{ duration: 0.5, ease: EASE }} />
                          </span>
                          <span className={cn("mt-2 block truncate text-[11px] font-bold uppercase tracking-[0.12em]", i <= step ? "text-fg" : "text-fg/70")}>
                            <span className="text-electric">0{i + 1}</span> <span className="hidden min-[400px]:inline">{s}</span>
                          </span>
                        </button>
                      ))}
                    </div>

                    <div className="mt-7 min-h-[340px]">
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.3, ease: EASE }}>
                          {step === 0 && (
                            <>
                              <h2 className="font-display text-2xl font-bold text-fg">Tell us about you</h2>
                              <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
                                <Field label="Full name" icon={User} error={errors.name}>
                                  <input autoComplete="name" value={f.name} onChange={(e) => set("name")(e.target.value)} placeholder="Full name" className={fieldCls} />
                                </Field>
                                <Field label="Work email" icon={Mail} error={errors.email} hint={f.email && isPersonalEmail(f.email) ? "A work email helps us prepare for your company." : undefined}>
                                  <input type="email" autoComplete="email" value={f.email} onChange={(e) => set("email")(e.target.value)} placeholder="you@company.com" className={fieldCls} />
                                </Field>
                                <Field label="Mobile" icon={Phone} error={errors.phone}>
                                  <input type="tel" inputMode="tel" autoComplete="tel" value={f.phone} onChange={(e) => set("phone")(e.target.value)} placeholder="+91 98765 43210" className={fieldCls} />
                                </Field>
                                <Field label="Company" icon={Building2} error={errors.company}>
                                  <input autoComplete="organization" value={f.company} onChange={(e) => set("company")(e.target.value)} placeholder="Company name" className={fieldCls} />
                                </Field>
                                <SelectField label="Your role" value={f.role} onChange={set("role")} options={ROLES} placeholder="Select your role" />
                                <SelectField label="Company size" value={f.size} onChange={set("size")} options={SIZES} placeholder="Number of employees" />
                              </div>
                            </>
                          )}
                          {step === 1 && (
                            <>
                              <h2 className="font-display text-2xl font-bold text-fg">What should we show you?</h2>
                              <p className="mt-1.5 text-sm text-fg/70">Pick one or more.</p>
                              <div className="mt-4">
                                <Chips options={INTERESTS} value={interests} onToggle={(v) => { setInterests((p) => (p.includes(v) ? p.filter((x) => x !== v) : [...p, v])); setErrors((e) => ({ ...e, interests: "" })); }} />
                                {errors.interests && <p className="mt-2 text-xs font-semibold text-red-500">{errors.interests}</p>}
                              </div>
                              <div className="mt-5 grid gap-3.5">
                                <SelectField label="Industry" value={f.industry} onChange={set("industry")} options={INDUSTRY_NAMES} placeholder="Select your industry" />
                                <Field label="Anything we should prepare? (optional)">
                                  <textarea rows={3} value={f.notes} onChange={(e) => set("notes")(e.target.value)} placeholder="Audience, scale, timeline..." className={cn(fieldCls, "resize-none pt-7 placeholder:text-fg/65")} />
                                </Field>
                              </div>
                            </>
                          )}
                          {step === 2 && (
                            <>
                              <h2 className="font-display text-2xl font-bold text-fg">Pick a time that works</h2>
                              <p className="mt-1.5 text-sm text-fg/70">Monday to Saturday, India Standard Time.</p>
                              <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-6">
                                {days.map((d) => (
                                  <button
                                    key={d.value}
                                    type="button"
                                    onClick={() => set("date")(d.value)}
                                    aria-pressed={f.date === d.value}
                                    className={cn("rounded-2xl border py-2.5 text-center transition", f.date === d.value ? "border-electric bg-electric text-white" : "border-line/15 bg-base/60 text-fg hover:border-electric/50")}
                                  >
                                    <span className="block text-[10px] font-bold uppercase tracking-widest opacity-70">{d.dow}</span>
                                    <span className="block font-display text-lg font-bold leading-tight">{d.num}</span>
                                    <span className="block text-[10px] font-semibold opacity-70">{d.mon}</span>
                                  </button>
                                ))}
                              </div>
                              <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6">
                                {SLOTS.map((s) => (
                                  <button
                                    key={s}
                                    type="button"
                                    onClick={() => set("slot")(s)}
                                    aria-pressed={f.slot === s}
                                    className={cn("rounded-full border py-2 text-sm font-bold tabular-nums transition", f.slot === s ? "border-electric bg-electric text-white" : "border-line/15 bg-base/60 text-fg hover:border-electric/50")}
                                  >
                                    {s}
                                  </button>
                                ))}
                              </div>
                              {errors.slot && <p className="mt-3 text-xs font-semibold text-red-500">{errors.slot}</p>}
                              <div className="mt-5 rounded-2xl border border-line/10 bg-base/60 p-4 text-sm">
                                <p className="font-semibold text-fg">{f.name || "You"} · {f.company}</p>
                                <p className="mt-1 text-fg/70">{interests.join(" · ")}</p>
                              </div>
                            </>
                          )}
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    {status === "error" && <p className="mt-4 text-sm font-semibold text-red-500">{error}</p>}

                    <div className="mt-6 flex items-center gap-3">
                      {step > 0 && (
                        <button type="button" onClick={() => setStep((s) => s - 1)} className="grid h-[52px] w-[52px] shrink-0 place-items-center rounded-full border border-line/15 text-fg transition hover:border-line/30" aria-label="Back">
                          <ArrowLeft className="h-5 w-5" />
                        </button>
                      )}
                      <button type="submit" disabled={status === "busy"} className="group flex h-[52px] flex-1 items-center justify-center gap-2 rounded-full bg-volt text-[15px] font-bold text-coal shadow-glow transition hover:brightness-95 disabled:opacity-60">
                        {status === "busy" ? (
                          <>
                            <Loader2 className="h-5 w-5 animate-spin" /> Booking your slot...
                          </>
                        ) : (
                          <>
                            {step < 2 ? "Continue" : "Confirm demo"}
                            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                          </>
                        )}
                      </button>
                    </div>
                    <p className="mt-4 text-center text-xs leading-relaxed text-fg/65">
                      We only use your details to arrange this demo. See our{" "}
                      <a href="/privacypolicy" className="underline underline-offset-2">privacy policy</a>.
                    </p>
                  </form>
                </Reveal>
                <div className="lg:hidden">
                  <PitchDetails />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {status !== "done" && (
        <section className="pb-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid items-center gap-6 rounded-[2rem] border border-line/10 bg-raise/70 p-6 sm:p-8 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-electric">Rather talk now?</p>
                <h2 className="mt-2 font-display text-2xl font-bold text-fg sm:text-3xl">Reach the team directly.</h2>
              </div>
              <ContactLines />
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
