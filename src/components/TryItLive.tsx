"use client";

/* "Try it live" - an interactive simulation of sending a reward and what the
   recipient sees on their phone. Purely a front-end demo: no money moves.
   Gift card brands shown use the real logos from our catalogue. */

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Bell, Check, CreditCard, Gift, IndianRupee, Mail, MessageCircle, Smartphone, Sparkles, Star } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { BRAND_LOGOS } from "@/data/giftBrands";
import { EASE, Reveal, SectionTag, cn } from "./ui";

type Kind = "upi" | "gift" | "points";
const KINDS: Array<{ key: Kind; label: string; icon: typeof Gift }> = [
  { key: "upi", label: "UPI cash", icon: IndianRupee },
  { key: "gift", label: "Gift card", icon: Gift },
  { key: "points", label: "Loyalty points", icon: Star },
];
const AMOUNTS = [500, 1000, 2000];
const CHANNELS = [
  { key: "SMS", icon: MessageCircle },
  { key: "WhatsApp", icon: Smartphone },
  { key: "Email", icon: Mail },
];
const GIFT_BRANDS = ["Amazon", "Flipkart", "Myntra", "Zomato"];

type Stage = "idle" | "arriving" | "message" | "claimed";

export default function TryItLive() {
  const [kind, setKind] = useState<Kind>("upi");
  const [amount, setAmount] = useState(1000);
  const [channel, setChannel] = useState("WhatsApp");
  const [name, setName] = useState("Riya");
  const [stage, setStage] = useState<Stage>("idle");
  const [brand, setBrand] = useState("Amazon");
  const phone = useRef<HTMLDivElement>(null);
  const send = () => {
    setStage("arriving");
    /* on phones the preview sits below the controls - bring it into view */
    if (window.innerWidth < 1024) phone.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  useEffect(() => {
    if (stage !== "arriving") return;
    const t = setTimeout(() => setStage("message"), 1100);
    return () => clearTimeout(t);
  }, [stage]);

  const reset = () => setStage("idle");
  const value = kind === "points" ? `${(amount * 2).toLocaleString("en-IN")} points` : `₹${amount.toLocaleString("en-IN")}`;
  const first = name.trim().split(" ")[0] || "there";

  return (
    <section id="try" className="relative overflow-hidden bg-base py-24 sm:py-32">
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[460px] w-[460px] rounded-full bg-electric/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTag index="06" label="Try it live" />
        <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal delay={0.05}>
            <h2 className="max-w-2xl font-display text-4xl font-bold leading-[1.02] tracking-tight text-fg sm:text-5xl lg:text-6xl">
              Send a reward. <span className="bt-grad-text">See what they see.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="max-w-md text-base leading-relaxed text-fg/60 sm:text-lg">
              Pick a reward, an amount and a channel - then watch it land on the recipient&apos;s phone. No app, no sign-up for them.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
          {/* controls */}
          <Reveal>
            <div className="rounded-[2rem] border border-line/10 bg-raise p-6 shadow-card sm:p-8">
              <label className="block">
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-fg/45">Recipient</span>
                <input
                  value={name}
                  maxLength={24}
                  onChange={(e) => {
                    setName(e.target.value);
                    reset();
                  }}
                  className="mt-2 w-full rounded-2xl border border-line/15 bg-base/70 px-4 py-3 text-[15px] font-semibold text-fg outline-none transition focus:border-electric/60"
                  aria-label="Recipient name"
                />
              </label>

              <p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-fg/45">Reward</p>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {KINDS.map((k) => (
                  <button
                    key={k.key}
                    onClick={() => {
                      setKind(k.key);
                      reset();
                    }}
                    className={cn(
                      "flex flex-col items-center gap-1.5 rounded-2xl border px-2 py-3 text-[13px] font-semibold transition",
                      kind === k.key ? "border-electric bg-electric/10 text-fg" : "border-line/15 bg-base/60 text-fg/60 hover:text-fg"
                    )}
                  >
                    <k.icon className={cn("h-5 w-5", kind === k.key ? "text-electric" : "text-fg/40")} />
                    {k.label}
                  </button>
                ))}
              </div>

              <p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-fg/45">Value</p>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {AMOUNTS.map((a) => (
                  <button
                    key={a}
                    onClick={() => {
                      setAmount(a);
                      reset();
                    }}
                    className={cn(
                      "rounded-full border py-2.5 text-sm font-bold tabular-nums transition",
                      amount === a ? "border-electric bg-electric text-white" : "border-line/15 bg-base/60 text-fg hover:border-electric/50"
                    )}
                  >
                    {kind === "points" ? `${(a * 2).toLocaleString("en-IN")} pts` : `₹${a.toLocaleString("en-IN")}`}
                  </button>
                ))}
              </div>

              <p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-fg/45">Deliver by</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {CHANNELS.map((c) => (
                  <button
                    key={c.key}
                    onClick={() => {
                      setChannel(c.key);
                      reset();
                    }}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-[13px] font-semibold transition",
                      channel === c.key ? "border-fg bg-fg text-[rgb(var(--c-base))]" : "border-line/15 bg-base/60 text-fg/65 hover:text-fg"
                    )}
                  >
                    <c.icon className="h-4 w-4" /> {c.key}
                  </button>
                ))}
              </div>

              <button
                onClick={send}
                disabled={stage === "arriving"}
                className="group mt-8 flex h-[54px] w-full items-center justify-center gap-2 rounded-full bg-volt text-[15px] font-bold text-coal shadow-glow transition hover:brightness-95 disabled:opacity-70"
              >
                {stage === "idle" ? "Send reward" : "Send again"} <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>
              <p className="mt-3 text-center text-xs text-fg/45">Interactive demo - no real money or messages are sent.</p>
            </div>
          </Reveal>

          {/* phone */}
          <Reveal delay={0.1}>
            <div ref={phone} className="relative mx-auto w-full max-w-[320px]">
              <div className="pointer-events-none absolute -inset-10 rounded-full bg-[radial-gradient(closest-side,rgba(37,99,235,.22),transparent)] blur-2xl" />
              <div className="relative aspect-[9/18.5] rounded-[3rem] border-[10px] border-[#0B0F14] bg-[#0B0F14] shadow-2xl">
                <div className="absolute left-1/2 top-2 z-20 h-5 w-24 -translate-x-1/2 rounded-full bg-black" />
                <div className="relative h-full overflow-hidden rounded-[2.3rem] bg-gradient-to-b from-[#EEF3FF] to-white">
                  <div className="flex items-center justify-between px-6 pt-3 text-[11px] font-semibold text-[#0B0F14]">
                    <span>9:41</span>
                    <span>5G</span>
                  </div>

                  <AnimatePresence mode="wait">
                    {stage === "idle" && (
                      <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex h-[85%] flex-col items-center justify-center px-6 text-center">
                        <Bell className="h-8 w-8 text-[#0B0F14]/25" />
                        <p className="mt-3 text-sm font-semibold text-[#0B0F14]/45">Waiting for a reward...</p>
                      </motion.div>
                    )}

                    {stage === "arriving" && (
                      <motion.div key="arriving" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex h-[85%] items-center justify-center">
                        <motion.span
                          className="grid h-16 w-16 place-items-center rounded-full bg-electric text-white"
                          animate={{ scale: [1, 1.15, 1], boxShadow: ["0 0 0 0 rgba(37,99,235,.5)", "0 0 0 22px rgba(37,99,235,0)", "0 0 0 0 rgba(37,99,235,0)"] }}
                          transition={{ duration: 1, repeat: Infinity }}
                        >
                          <Sparkles className="h-7 w-7" />
                        </motion.span>
                      </motion.div>
                    )}

                    {stage === "message" && (
                      <motion.div key="msg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="px-3 pt-4">
                        <motion.div initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: "spring", stiffness: 260, damping: 20 }} className="rounded-2xl bg-white p-3 shadow-[0_10px_30px_-12px_rgba(15,23,42,.35)]">
                          <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#0B0F14]/45">
                            {channel === "Email" ? <Mail className="h-3 w-3" /> : <MessageCircle className="h-3 w-3" />} {channel} · now
                          </p>
                          <p className="mt-1.5 text-[13px] font-semibold leading-snug text-[#0B0F14]">
                            Hi {first}, you&apos;ve received {value} {kind === "gift" ? "as a gift card" : kind === "upi" ? "cash" : ""} from Acme Corp. Tap to claim.
                          </p>
                        </motion.div>

                        <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.35, ease: EASE, duration: 0.5 }} className="mt-4 rounded-3xl bg-white p-4 text-center shadow-[0_14px_40px_-16px_rgba(15,23,42,.4)]">
                          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-electric">{kind === "upi" ? "UPI reward" : kind === "gift" ? "Gift card" : "Loyalty points"}</p>
                          <p className="mt-1 font-display text-3xl font-bold text-[#0B0F14]">{value}</p>
                          {kind === "gift" && (
                            <div className="mt-3 grid grid-cols-2 gap-2">
                              {GIFT_BRANDS.map((b) => (
                                <button key={b} onClick={() => setBrand(b)} className={cn("relative h-11 rounded-xl border bg-white transition", brand === b ? "border-electric ring-2 ring-electric/30" : "border-black/10")}>
                                  <Image src={BRAND_LOGOS[b]} alt={`${b} logo`} fill sizes="120px" className="object-contain p-1.5" />
                                </button>
                              ))}
                            </div>
                          )}
                          {kind === "points" && <p className="mt-2 text-xs text-[#0B0F14]/55">Redeem on 500+ brands</p>}
                          {kind === "upi" && <p className="mt-2 text-xs text-[#0B0F14]/55">Straight to your bank via UPI</p>}
                          <button onClick={() => setStage("claimed")} className="mt-4 w-full rounded-full bg-[#0B0F14] py-2.5 text-sm font-bold text-white">
                            {kind === "gift" ? `Claim ${brand} card` : "Claim now"}
                          </button>
                        </motion.div>
                      </motion.div>
                    )}

                    {stage === "claimed" && (
                      <motion.div key="done" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex h-[85%] flex-col items-center justify-center px-6 text-center">
                        <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 14 }} className="grid h-16 w-16 place-items-center rounded-full bg-[#16A34A] text-white">
                          <Check className="h-8 w-8" strokeWidth={3} />
                        </motion.span>
                        <p className="mt-4 font-display text-xl font-bold text-[#0B0F14]">
                          {kind === "upi" ? `${value} credited` : kind === "gift" ? `${brand} card ready` : `${value} added`}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#0B0F14]/55">
                          {kind === "upi" ? "Paid to the bank account linked to their UPI ID." : kind === "gift" ? "Card number and PIN delivered - use it at checkout." : "Available in their rewards wallet to redeem any time."}
                        </p>
                        {kind === "gift" && (
                          <div className="mt-4 flex w-full items-center gap-3 rounded-2xl bg-white p-3 shadow-[0_10px_30px_-14px_rgba(15,23,42,.35)]">
                            <span className="relative h-9 w-14 shrink-0">
                              <Image src={BRAND_LOGOS[brand]} alt="" fill sizes="56px" className="object-contain" />
                            </span>
                            <span className="text-left font-mono text-[11px] text-[#0B0F14]/70">
                              <CreditCard className="mr-1 inline h-3 w-3" />
                              XXXX-XXXX-4821
                            </span>
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
