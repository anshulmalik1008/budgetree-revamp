"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Bike,
  CalendarHeart,
  Check,
  CheckCircle2,
  Coins,
  Gift,
  Loader2,
  Package,
  BedDouble,
  BusFront,
  Palmtree,
  Plane,
  Ticket,
  TrainFront,
  Receipt,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Store,
  Users,
  Wallet,
  Zap,
} from "lucide-react";
import { AnimNum, Frame, col, useTick } from "../shared";

/* Animated mini-product mockups, one per portfolio category.
   Pure SVG/DOM + framer-motion so they stay light and theme-aware. */

function LoyaltyVisual() {
  const t = useTick(1400, 1000);
  const tiers = [
    { name: "Distributor", icon: Store, pts: 12400 },
    { name: "Dealer", icon: Users, pts: 8650 },
    { name: "Retailer", icon: ShoppingBag, pts: 3920 },
    { name: "Influencer", icon: Sparkles, pts: 1780 },
  ];
  const active = t % tiers.length;
  return (
    <Frame title="VyapaarX - channel loyalty">
      <div className="grid gap-3 p-4 sm:p-5">
        {tiers.map((tier, i) => (
          <div key={tier.name} className="relative">
            <motion.div
              animate={{
                borderColor: i === active ? col("acc", 0.6) : col("line", 0.1),
                backgroundColor: i === active ? col("acc", 0.08) : col("sunken", 0.5),
              }}
              className="flex items-center gap-3 rounded-xl border px-3 py-2.5"
            >
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-acc/15 text-acc">
                <tier.icon className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-fg">{tier.name}</p>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-line/10">
                  <motion.div
                    className="h-full rounded-full bg-acc"
                    initial={{ width: "10%" }}
                    animate={{ width: `${30 + ((t * 13 + i * 17) % 65)}%` }}
                    transition={{ duration: 1.1, ease: "easeOut" }}
                  />
                </div>
              </div>
              <span className="font-display text-sm font-semibold text-acc">
                <AnimNum value={tier.pts + (t * (4 - i) * 37) % 900} /> pts
              </span>
            </motion.div>
            <AnimatePresence>
              {i === active && (
                <motion.span
                  key={t}
                  initial={{ opacity: 0, y: 6, scale: 0.8 }}
                  animate={{ opacity: 1, y: -2, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6 }}
                  className="absolute right-24 top-1 rounded-full bg-volt px-2 py-0.5 text-[10px] font-bold text-coal"
                >
                  +{120 + (t % 7) * 40} pts
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </Frame>
  );
}

function RewardsVisual() {
  const t = useTick(1700, 1000);
  const items = [
    { icon: Gift, label: "Gift cards", sub: "500+ brands", tone: "grape" },
    { icon: Plane, label: "Flights", sub: "Domestic & intl", tone: "azure" },
    { icon: Coins, label: "Gold & silver", sub: "24K digital", tone: "honey" },
    { icon: Bike, label: "Two-wheelers", sub: "Bumper rewards", tone: "jade" },
    { icon: Receipt, label: "Bills", sub: "Pay with points", tone: "acc" },
    { icon: Package, label: "Merchandise", sub: "Delivered", tone: "grape" },
  ];
  const pick = t % items.length;
  return (
    <Frame title="Redemption Portal - your brand">
      <div className="p-4 sm:p-5">
        <div className="mb-3 flex items-center justify-between rounded-xl bg-sunken/70 px-3 py-2">
          <span className="text-xs text-fg/60">Your balance</span>
          <span className="font-display text-[15px] font-semibold text-grape">
            <AnimNum value={48250 - (t % 9) * 1250} /> pts
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {items.map((it, i) => (
            <motion.div
              key={it.label}
              animate={{
                scale: i === pick ? 1.05 : 1,
                borderColor: i === pick ? col(it.tone, 0.7) : col("line", 0.1),
              }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
              className="relative rounded-xl border bg-raise p-2.5 text-center"
            >
              <span
                className="mx-auto grid h-9 w-9 place-items-center rounded-lg"
                style={{ background: col(it.tone, 0.15), color: col(it.tone) }}
              >
                <it.icon className="h-4 w-4" />
              </span>
              <p className="mt-1.5 truncate text-[11px] font-semibold text-fg">{it.label}</p>
              <p className="truncate text-[9px] text-fg/65">{it.sub}</p>
              {i === pick && (
                <motion.span
                  layoutId="redeem-dot"
                  className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-volt text-coal"
                >
                  <Check className="h-3 w-3" />
                </motion.span>
              )}
            </motion.div>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.p
            key={pick}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mt-3 flex items-center gap-2 rounded-lg bg-grape/10 px-3 py-2 text-xs text-fg/80"
          >
            <CheckCircle2 className="h-4 w-4 text-grape" /> {items[pick].label} redeemed - delivered instantly
          </motion.p>
        </AnimatePresence>
      </div>
    </Frame>
  );
}

const PAYEES = ["Sharma Traders", "Ravi K. (Electrician)", "Gupta Agencies", "Priya S. (Salary)", "Metro Distributors", "Anil (Mechanic)"];
const MODES = ["IMPS", "UPI", "NEFT", "UPI", "IMPS", "UPI"];

function PaymentsVisual() {
  const t = useTick(1100, 1000);
  const rows = [0, 1, 2, 3].map((k) => {
    const idx = (t + k) % PAYEES.length;
    return { idx, done: k > 0, amt: 500 + ((idx * 2731 + t * 97) % 24000) };
  });
  return (
    <Frame title="Payouts - Connected Banking">
      <div className="p-4 sm:p-5">
        <div className="mb-3 grid grid-cols-2 gap-2">
          <div className="rounded-xl bg-sunken/70 px-3 py-2">
            <p className="text-[10px] uppercase tracking-wider text-fg/65">Paid today</p>
            <p className="font-display text-[15px] font-semibold text-jade">
              <AnimNum value={1284500 + t * 8350} prefix="₹" />
            </p>
          </div>
          <div className="rounded-xl bg-sunken/70 px-3 py-2">
            <p className="text-[10px] uppercase tracking-wider text-fg/65">Approvals</p>
            <p className="font-display text-[15px] font-semibold text-fg">Maker-checker</p>
          </div>
        </div>
        <div className="space-y-2">
          <AnimatePresence initial={false}>
            {rows.map((r, k) => (
              <motion.div
                key={`${t}-${k}`}
                layout
                initial={k === 0 ? { opacity: 0, y: -16 } : false}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 rounded-xl border border-line/10 bg-raise px-3 py-2"
              >
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-jade/15 text-jade">
                  <Wallet className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-fg">{PAYEES[r.idx]}</p>
                  <p className="text-[10px] text-fg/65">{MODES[r.idx]}</p>
                </div>
                <span className="text-xs font-semibold text-fg">₹{r.amt.toLocaleString("en-IN")}</span>
                {r.done ? (
                  <CheckCircle2 className="h-4 w-4 text-jade" />
                ) : (
                  <Loader2 className="h-4 w-4 animate-spin text-honey" />
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </Frame>
  );
}

const CODE = [
  { t: "POST /v1/giftcards/orders", c: "text-azure" },
  { t: "{", c: "text-fg/60" },
  { t: '  "brand": "AMAZON",', c: "text-fg/85" },
  { t: '  "amount": 1000,', c: "text-fg/85" },
  { t: '  "deliver_to": "+91 98XXX XXX10"', c: "text-fg/85" },
  { t: "}", c: "text-fg/60" },
  { t: "", c: "" },
  { t: "200 OK  ·  142 ms", c: "text-jade" },
  { t: '{ "status": "DELIVERED", "code": "XXXX-XXXX" }', c: "text-acc" },
];

function ApisVisual() {
  const t = useTick(380, 40);
  const shown = Math.min(CODE.length, t % 26);
  return (
    <Frame title="sandbox.budgetree - API console" status="Sandbox">
      <div className="min-h-[260px] bg-[#070C0A] p-4 font-mono text-[11px] leading-6 sm:text-xs">
        {CODE.slice(0, shown).map((l, i) => (
          <motion.p key={i} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} className={l.c}>
            {l.t || " "}
          </motion.p>
        ))}
        <span className="inline-block h-4 w-2 animate-pulse bg-acc align-middle" />
        <div className="mt-3 flex flex-wrap gap-1.5">
          {["Gift cards", "Travel", "Gold", "BBPS", "Verify", "Payouts"].map((x) => (
            <span key={x} className="rounded-md border border-white/10 px-2 py-0.5 text-[10px] text-white/60">
              {x}
            </span>
          ))}
        </div>
      </div>
    </Frame>
  );
}

function DevelopmentVisual() {
  const t = useTick(900, 1000);
  const tiles = [
    { icon: Receipt, l: "Bills" },
    { icon: Smartphone, l: "Recharge" },
    { icon: Wallet, l: "Transfer" },
    { icon: Plane, l: "Travel" },
    { icon: Gift, l: "Gift cards" },
    { icon: Coins, l: "Gold" },
    { icon: ShoppingBag, l: "Shop" },
    { icon: Zap, l: "Rewards" },
  ];
  const built = (t % 12) + 1;
  return (
    <div className="relative mx-auto w-[250px]">
      <div className="rounded-[2.2rem] border border-line/20 bg-raise p-3 shadow-card">
        <div className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-line/20" />
        <div className="rounded-2xl bg-gradient-to-br from-honey/30 to-honey/5 p-3">
          <p className="text-[10px] text-fg/60">Your brand</p>
          <p className="font-display text-lg font-semibold text-fg">
            <AnimNum value={24890 + (t % 10) * 315} prefix="₹" />
          </p>
          <p className="text-[10px] text-fg/65">Wallet balance</p>
        </div>
        <div className="mt-3 grid grid-cols-4 gap-2">
          {tiles.map((tile, i) => (
            <motion.div
              key={tile.l}
              initial={false}
              animate={{ opacity: i < built ? 1 : 0.15, scale: i < built ? 1 : 0.8, y: i < built ? 0 : 8 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="flex flex-col items-center gap-1"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-honey/15 text-honey">
                <tile.icon className="h-4 w-4" />
              </span>
              <span className="text-[9px] text-fg/60">{tile.l}</span>
            </motion.div>
          ))}
        </div>
        <div className="mt-3 space-y-1.5">
          {[0, 1].map((k) => (
            <div key={k} className="h-8 rounded-lg bg-sunken/70" />
          ))}
        </div>
      </div>
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="absolute -right-10 top-10 rounded-xl border border-line/15 bg-raise px-3 py-2 text-[10px] font-semibold text-fg shadow-card"
      >
        <span className="text-honey">●</span> Android · iOS · Web
      </motion.div>
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 3.4, repeat: Infinity }}
        className="absolute -left-10 bottom-16 rounded-xl border border-line/15 bg-raise px-3 py-2 text-[10px] font-semibold text-fg shadow-card"
      >
        Hosted in India · VAPT
      </motion.div>
    </div>
  );
}

function BusinessVisual() {
  const t = useTick(1500, 1000);
  const bars = [42, 64, 51, 78, 69, 88, 74];
  return (
    <Frame title="FSA + Orders - today">
      <div className="grid grid-cols-5 gap-3 p-4 sm:p-5">
        <div className="col-span-3 rounded-xl bg-sunken/60 p-3">
          <p className="text-[10px] uppercase tracking-wider text-fg/65">Orders booked</p>
          <p className="font-display text-lg font-semibold text-acc">
            <AnimNum value={1240 + t * 23} />
          </p>
          <div className="mt-2 flex h-20 items-end gap-1.5">
            {bars.map((b, i) => (
              <motion.div
                key={i}
                className="flex-1 rounded-t-md bg-acc/70"
                animate={{ height: `${Math.max(20, (b + ((t + i) * 11) % 30) % 100)}%` }}
                transition={{ duration: 0.9, ease: "easeOut" }}
              />
            ))}
          </div>
        </div>
        <div className="col-span-2 space-y-2">
          {[
            ["Visits", 86 + (t % 9), "jade"],
            ["Targets", 72 + (t % 15), "honey"],
            ["Stock OK", 94 - (t % 4), "azure"],
          ].map(([l, v, tone]) => (
            <div key={l as string} className="rounded-xl bg-sunken/60 px-3 py-2">
              <p className="text-[10px] text-fg/65">{l}</p>
              <div className="mt-1 flex items-center gap-2">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line/10">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: col(tone as string) }}
                    animate={{ width: `${v}%` }}
                  />
                </div>
                <span className="text-[11px] font-semibold text-fg">{v}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

const PEOPLE = ["Neha", "Arjun", "Fatima", "Rohit", "Kavya"];

function HrVisual() {
  const t = useTick(2000, 1000);
  const p = PEOPLE[t % PEOPLE.length];
  return (
    <Frame title="HRMS - Employee Engagement">
      <div className="grid gap-3 p-4 sm:grid-cols-2 sm:p-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={p}
            initial={{ opacity: 0, rotateY: 70 }}
            animate={{ opacity: 1, rotateY: 0 }}
            exit={{ opacity: 0, rotateY: -70 }}
            transition={{ duration: 0.5 }}
            className="rounded-xl bg-gradient-to-br from-grape/25 to-grape/5 p-4"
          >
            <CalendarHeart className="h-5 w-5 text-grape" />
            <p className="mt-2 text-sm font-semibold text-fg">Happy work anniversary, {p}!</p>
            <p className="mt-1 text-[11px] text-fg/60">₹2,000 reward sent · redeem on 500+ brands</p>
          </motion.div>
        </AnimatePresence>
        <div className="flex items-center gap-3 rounded-xl bg-sunken/60 p-4">
          <svg viewBox="0 0 36 36" className="h-16 w-16 -rotate-90">
            <circle cx="18" cy="18" r="15" fill="none" stroke={col("line", 0.12)} strokeWidth="4" />
            <motion.circle
              cx="18"
              cy="18"
              r="15"
              fill="none"
              stroke={col("grape")}
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="94.2"
              animate={{ strokeDashoffset: 94.2 * (1 - (0.82 + (t % 5) * 0.03)) }}
              transition={{ duration: 1 }}
            />
          </svg>
          <div>
            <p className="text-[10px] uppercase tracking-wider text-fg/65">Attendance</p>
            <p className="font-display text-xl font-semibold text-fg">{82 + (t % 5) * 3}%</p>
          </div>
        </div>
        <div className="col-span-full flex items-center justify-between rounded-xl border border-line/10 px-3 py-2 text-xs">
          <span className="text-fg/60">Payroll for this month</span>
          <span className="flex items-center gap-1.5 font-semibold text-jade">
            <CheckCircle2 className="h-4 w-4" /> Disbursed via Payouts
          </span>
        </div>
      </div>
    </Frame>
  );
}

function GiftingVisual() {
  const icons = [Gift, Sparkles, Coins, Package, Gift, Sparkles];
  return (
    <div className="relative mx-auto grid h-[300px] w-full max-w-[360px] place-items-center">
      <div className="absolute inset-8 rounded-full glow-gold" />
      {icons.map((I, i) => (
        <motion.span
          key={i}
          className="absolute grid h-11 w-11 place-items-center rounded-2xl border border-line/15 bg-raise text-honey shadow-card"
          animate={{
            x: Math.cos((i / icons.length) * Math.PI * 2) * 130,
            y: [Math.sin((i / icons.length) * Math.PI * 2) * 110 - 6, Math.sin((i / icons.length) * Math.PI * 2) * 110 + 6],
          }}
          transition={{ y: { duration: 2.4 + i * 0.3, repeat: Infinity, repeatType: "mirror" }, x: { duration: 0 } }}
        >
          <I className="h-5 w-5" />
        </motion.span>
      ))}
      <motion.div
        animate={{ rotate: [-3, 3, -3] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="relative w-44 rounded-2xl bg-gradient-to-br from-gold to-[#d99a1e] p-5 text-coal shadow-card"
      >
        <div className="absolute inset-y-0 left-1/2 w-3 -translate-x-1/2 bg-coal/15" />
        <div className="absolute inset-x-0 top-1/2 h-3 -translate-y-1/2 bg-coal/15" />
        <p className="relative text-[10px] font-bold uppercase tracking-widest">Festive hamper</p>
        <p className="relative mt-8 font-display text-lg font-bold">Your logo here</p>
      </motion.div>
    </div>
  );
}


/* ---------- offering-specific visuals ---------- */

function QrVisual() {
  const t = useTick(2600, 1000);
  const amt = [50, 100, 25, 200, 75][t % 5];
  const cells = Array.from({ length: 81 }, (_, i) => {
    const r = Math.floor(i / 9), c = i % 9;
    const finder = (r < 3 && c < 3) || (r < 3 && c > 5) || (r > 5 && c < 3);
    return finder || ((i * 7 + 3) % 5 < 2);
  });
  return (
    <div className="relative mx-auto grid max-w-[420px] grid-cols-[1fr_1.1fr] items-center gap-6">
      <div className="relative rounded-3xl border border-line/15 bg-white p-4 shadow-card">
        <div className="grid grid-cols-9 gap-[3px]">
          {cells.map((on, i) => (
            <span key={i} className={on ? "aspect-square rounded-[2px] bg-[#0B0F0E]" : "aspect-square"} />
          ))}
        </div>
        <motion.span
          className="absolute inset-x-3 h-0.5 rounded-full bg-[#7C5CFF] shadow-[0_0_12px_#7C5CFF]"
          animate={{ top: ["12%", "88%", "12%"] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        />
        <p className="mt-3 text-center text-[10px] font-semibold uppercase tracking-widest text-[#0B0F0E]/60">Scan to earn</p>
      </div>
      <div className="space-y-3">
        <AnimatePresence mode="wait">
          <motion.div
            key={t}
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ type: "spring", stiffness: 240, damping: 20 }}
            className="rounded-2xl border border-line/15 bg-raise p-4 shadow-card"
          >
            <p className="flex items-center gap-1.5 text-[11px] font-semibold text-jade">
              <CheckCircle2 className="h-3.5 w-3.5" /> Credited via UPI
            </p>
            <p className="mt-1 text-2xl font-bold text-fg">₹{amt}</p>
            <p className="text-[11px] text-fg/65">to retailer@upi · under 5s</p>
          </motion.div>
        </AnimatePresence>
        <div className="rounded-2xl bg-sunken/70 p-3">
          <p className="text-[10px] uppercase tracking-wider text-fg/65">Scans today</p>
          <p className="text-lg font-semibold text-grape">
            <AnimNum value={18420 + t * 37} />
          </p>
        </div>
      </div>
    </div>
  );
}

const BRANDS = ["Amazon", "Flipkart", "Myntra", "Zomato", "PVR", "Cleartrip"];

function BulkOrderVisual() {
  const t = useTick(1500, 1000);
  const qty = 50 + (t % 8) * 25;
  return (
    <Frame title="Self-serve portal - new order">
      <div className="p-4 sm:p-5">
        <div className="grid grid-cols-3 gap-2">
          {BRANDS.map((b, i) => (
            <motion.div
              key={b}
              animate={{ borderColor: i === t % BRANDS.length ? col("grape", 0.7) : col("line", 0.1), y: i === t % BRANDS.length ? -3 : 0 }}
              className="rounded-xl border bg-raise px-2 py-3 text-center text-xs font-semibold text-fg"
            >
              {b}
            </motion.div>
          ))}
        </div>
        <div className="mt-3 space-y-2 rounded-xl bg-sunken/60 p-3 text-xs">
          <div className="flex justify-between text-fg/60"><span>Quantity</span><span className="font-semibold text-fg"><AnimNum value={qty} /></span></div>
          <div className="flex justify-between text-fg/60"><span>Value per card</span><span className="font-semibold text-fg">₹1,000</span></div>
          <div className="flex justify-between border-t border-line/10 pt-2 text-fg/60"><span>Total</span><span className="font-semibold text-grape"><AnimNum value={qty * 1000} prefix="₹" /></span></div>
        </div>
        <div className="mt-3 flex items-center justify-between rounded-xl bg-volt px-4 py-2.5 text-xs font-bold text-coal">
          Pay &amp; send now <span>GST invoice included</span>
        </div>
      </div>
    </Frame>
  );
}

function VerifyVisual() {
  const t = useTick(900, 1000);
  const checks = ["Aadhaar authentication", "PAN verified", "GST active", "Bank account (penny drop)", "Employee record"];
  const done = t % (checks.length + 3);
  return (
    <Frame title="Verification APIs - onboarding check">
      <div className="space-y-2 p-4 sm:p-5">
        {checks.map((c, i) => (
          <div key={c} className="flex items-center justify-between rounded-xl border border-line/10 bg-raise px-3 py-2.5">
            <span className="text-sm text-fg">{c}</span>
            {i < done ? (
              <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex items-center gap-1 text-xs font-semibold text-jade">
                <CheckCircle2 className="h-4 w-4" /> Verified
              </motion.span>
            ) : i === done ? (
              <Loader2 className="h-4 w-4 animate-spin text-azure" />
            ) : (
              <span className="h-2 w-2 rounded-full bg-line/20" />
            )}
          </div>
        ))}
      </div>
    </Frame>
  );
}

export type TravelMode = "flight" | "bus" | "train" | "hotel" | "holiday" | "experience";
const TRAVEL: Record<TravelMode, { title: string; icon: typeof Plane; items: [string, string, string, number][]; tiles: [string, string][] }> = {
  flight: { title: "Flights API", icon: Plane, items: [["DEL", "BOM", "Non-stop · 2h 10m", 4890], ["BLR", "GOI", "Non-stop · 1h 15m", 3240], ["HYD", "DXB", "Non-stop · 3h 55m", 14650]], tiles: [["Ticketing", "PNR in seconds"], ["Payment", "Points + pay"]] },
  bus: { title: "Bus API", icon: BusFront, items: [["Delhi", "Jaipur", "AC Sleeper · 5h 30m", 899], ["Pune", "Goa", "Volvo AC · 9h 40m", 1250], ["Bengaluru", "Chennai", "AC Seater · 6h", 720]], tiles: [["Seats", "Live layouts"], ["Ticket", "Instant m-ticket"]] },
  train: { title: "Train API", icon: TrainFront, items: [["NDLS", "BCT", "3A · 15h 50m", 2870], ["SBC", "MAS", "CC · 5h", 1035], ["HWH", "NDLS", "2A · 17h 10m", 4210]], tiles: [["PNR", "Status in real time"], ["Running", "Live location"]] },
  hotel: { title: "Hotels API", icon: BedDouble, items: [["Goa", "2 nights", "Deluxe room · breakfast", 6400], ["Jaipur", "1 night", "Heritage suite", 5200], ["Munnar", "3 nights", "Valley-view room", 9300]], tiles: [["Rooms", "Live rates"], ["Voucher", "Instant confirmation"]] },
  holiday: { title: "Holiday Packages API", icon: Palmtree, items: [["Kerala", "4N / 5D", "Stay + transfers + sightseeing", 18900], ["Bali", "5N / 6D", "Villa + flights + tours", 54900], ["Kashmir", "5N / 6D", "Houseboat + Gulmarg", 26500]], tiles: [["Itinerary", "Day-wise plan"], ["Payment", "Points + pay"]] },
  experience: { title: "Experiences API", icon: Ticket, items: [["Scuba", "Goa", "Sat 10:00 · 2 guests", 3500], ["Food walk", "Delhi", "Sun 18:00 · 2 guests", 1400], ["Paragliding", "Bir", "Fri 09:00 · 1 guest", 2800]], tiles: [["Slots", "Live availability"], ["Ticket", "Instant e-ticket"]] },
};
const TRAVEL_ALL: TravelMode[] = ["flight", "bus", "train", "hotel", "holiday", "experience"];

export const TRAVEL_MODE_BY_SLUG: Record<string, TravelMode | "all"> = {
  "travel-api": "all",
  "flights-api": "flight",
  "bus-api": "bus",
  "train-api": "train",
  "hotels-api": "hotel",
  "holiday-packages-api": "holiday",
  "experiences-api": "experience",
};

export function TravelVisual({ mode }: { mode?: TravelMode }) {
  const t = useTick(2200, 1000);
  const m: TravelMode = mode ?? TRAVEL_ALL[t % TRAVEL_ALL.length];
  const d = TRAVEL[m];
  const [a, b, meta, price] = d.items[(mode ? t : Math.floor(t / TRAVEL_ALL.length)) % d.items.length];
  const Icon = d.icon;
  const route = m === "flight" || m === "bus" || m === "train";
  return (
    <Frame title={mode ? `${d.title} - live booking` : "Travel API - six APIs, one stack"}>
      <div className="p-4 sm:p-5">
        {!mode && (
          <div className="mb-3 flex flex-wrap gap-1.5">
            {TRAVEL_ALL.map((k) => {
              const I = TRAVEL[k].icon;
              return (
                <span key={k} className={`grid h-7 w-7 place-items-center rounded-lg border transition ${k === m ? "border-azure/60 bg-azure/15 text-azure" : "border-line/10 text-fg/65"}`}>
                  <I className="h-3.5 w-3.5" />
                </span>
              );
            })}
          </div>
        )}
        <AnimatePresence mode="wait">
          <motion.div key={`${m}-${t}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="rounded-2xl bg-sunken/60 p-4">
            {route ? (
              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-xl font-bold text-fg sm:text-2xl">{a}</span>
                <div className="relative mx-2 h-px min-w-[40px] flex-1 bg-line/20">
                  <motion.span className="absolute -top-2 text-azure" initial={{ left: "0%" }} animate={{ left: "88%" }} transition={{ duration: 1.8, ease: "easeInOut" }}>
                    <Icon className="h-4 w-4" />
                  </motion.span>
                </div>
                <span className="truncate text-xl font-bold text-fg sm:text-2xl">{b}</span>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-azure/15 text-azure">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-lg font-bold text-fg">{a}</p>
                  <p className="text-xs text-fg/70">{b}</p>
                </div>
              </div>
            )}
            <div className="mt-3 flex items-center justify-between gap-2 text-xs text-fg/70">
              <span className="truncate">{meta}</span>
              <span className="shrink-0 font-semibold text-azure">₹{price.toLocaleString("en-IN")}</span>
            </div>
          </motion.div>
        </AnimatePresence>
        <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
          {d.tiles.map(([k, v]) => (
            <div key={k} className="rounded-xl border border-line/10 bg-raise p-3">
              <p className="text-fg/65">{k}</p>
              <p className="font-semibold text-fg">{v}</p>
            </div>
          ))}
        </div>
        <p className="mt-2 text-right text-[10px] text-fg/70">Sample data</p>
      </div>
    </Frame>
  );
}

export default function CategoryVisual({ slug, offering }: { slug: string; offering?: string }) {
  switch (offering) {
    case "qr-cashtoken":
    case "retailer-loyalty":
      return <QrVisual />;
    case "self-serve-portal":
      return <BulkOrderVisual />;
    case "verification-apis":
      return <VerifyVisual />;
    case "travel-api":
      return <TravelVisual />;
    case "flights-api":
      return <TravelVisual mode="flight" />;
    case "bus-api":
      return <TravelVisual mode="bus" />;
    case "train-api":
      return <TravelVisual mode="train" />;
    case "hotels-api":
      return <TravelVisual mode="hotel" />;
    case "holiday-packages-api":
      return <TravelVisual mode="holiday" />;
    case "experiences-api":
      return <TravelVisual mode="experience" />;
  }
  switch (slug) {
    case "loyalty":
      return <LoyaltyVisual />;
    case "rewards":
      return <RewardsVisual />;
    case "payments":
      return <PaymentsVisual />;
    case "apis":
      return <ApisVisual />;
    case "development":
      return <DevelopmentVisual />;
    case "business-software":
    case "management-suite":
    case "sales-distribution":
    case "supply-chain":
      return <BusinessVisual />;
    case "hr":
      return <HrVisual />;
    default:
      return <GiftingVisual />;
  }
}
