"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Bell,
  CheckCircle2,
  ChevronRight,
  Clock,
  Lock,
  Search,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import type { Category, Offering } from "@/data/portfolio";
import type { OfferingDetails } from "@/data/portfolioDetails";
import { cn } from "../ui";
import { bright, col } from "../shared";
import { TRAVEL_MODE_BY_SLUG, TravelVisual } from "./CategoryVisual";

/* ------------------------------------------------------------------
   Product screen mockups for /platform pages.
   Five archetypes (console, mobile app, catalogue, API console, flow),
   filled from each product's own features, capabilities and use cases,
   so every product shows screens that match what it actually does.
   All numbers are labelled "Sample data".
------------------------------------------------------------------- */

type Row = { name: string; sub: string; value: string; status: "ok" | "wait" | "new" };

type CatPreset = {
  kpis: [string, string, string][]; // label, value, trend
  chart: string;
  tableTitle: string;
  rows: Row[];
  appBalance: [string, string];
  storeItems: [string, string][];
  device: "admin" | "member" | "field";
  actions: [string, string];
};

const PRESETS: Record<string, CatPreset> = {
  loyalty: {
    kpis: [["Active members", "12,480", "+8.2%"], ["Points issued", "48.2L", "+12%"], ["Redemption rate", "64%", "+5%"]],
    chart: "Points earned vs redeemed",
    tableTitle: "Top performers this month",
    rows: [
      { name: "Sharma Traders", sub: "Distributor · Jaipur", value: "18,400 pts", status: "ok" },
      { name: "Gupta Hardware", sub: "Dealer · Indore", value: "12,950 pts", status: "ok" },
      { name: "Ravi K.", sub: "Electrician · Pune", value: "4,120 pts", status: "new" },
      { name: "Metro Paints", sub: "Retailer · Lucknow", value: "3,780 pts", status: "wait" },
    ],
    appBalance: ["Your points", "8,650"],
    storeItems: [["Amazon", "₹500"], ["Flipkart", "₹1,000"], ["Gold 0.1g", "650 pts"], ["Flight", "8,400 pts"], ["Bike", "Bumper"], ["Recharge", "₹199"]],
    device: "member",
    actions: ["Redeem", "History"],
  },
  rewards: {
    kpis: [["Rewards sent", "1.24L", "+18%"], ["Claim rate", "91%", "+3%"], ["Avg. delivery", "3 sec", "-1s"]],
    chart: "Rewards sent per day",
    tableTitle: "Recent rewards",
    rows: [
      { name: "Neha S.", sub: "Spot award · Email", value: "₹2,000", status: "ok" },
      { name: "Arjun M.", sub: "Referral bonus · UPI", value: "₹500", status: "ok" },
      { name: "Retailer #2093", sub: "QR scan · UPI", value: "₹50", status: "ok" },
      { name: "Kavya R.", sub: "Festive gift · WhatsApp", value: "₹1,000", status: "wait" },
    ],
    appBalance: ["Reward balance", "₹2,500"],
    storeItems: [["Amazon", "₹500"], ["Myntra", "₹1,000"], ["Swiggy", "₹250"], ["Gold", "₹1,000"], ["Flights", "₹5,000"], ["UPI cash", "Any"]],
    device: "member",
    actions: ["Redeem", "History"],
  },
  payments: {
    kpis: [["Paid today", "₹12.8L", "+9%"], ["Success rate", "99.6%", "+0.2%"], ["Pending approval", "14", "-6"]],
    chart: "Payout volume this week",
    tableTitle: "Payout batch #4821",
    rows: [
      { name: "Sharma Traders", sub: "IMPS · RBL Bank", value: "₹48,200", status: "ok" },
      { name: "Priya S.", sub: "Salary · NEFT", value: "₹62,500", status: "ok" },
      { name: "Anil (Mechanic)", sub: "Cashback · UPI", value: "₹350", status: "ok" },
      { name: "Metro Distributors", sub: "Vendor · RTGS", value: "₹3,40,000", status: "wait" },
    ],
    appBalance: ["Wallet balance", "₹24,890"],
    storeItems: [["Electricity", "Due ₹1,840"], ["Mobile", "Plans"], ["DTH", "Recharge"], ["FASTag", "Top-up"], ["Broadband", "Due ₹999"], ["Insurance", "Premium"]],
    device: "admin",
    actions: ["Pay now", "Statement"],
  },
  apis: {
    kpis: [["API calls today", "2.1L", "+14%"], ["Success", "99.8%", "+0.1%"], ["Avg. latency", "142 ms", "-18ms"]],
    chart: "Requests per hour",
    tableTitle: "Recent requests",
    rows: [
      { name: "POST /orders", sub: "req_8XyQ2", value: "200 · 138 ms", status: "ok" },
      { name: "GET /catalogue", sub: "req_8XyQ3", value: "200 · 96 ms", status: "ok" },
      { name: "POST /verify", sub: "req_8XyQ4", value: "200 · 210 ms", status: "ok" },
      { name: "POST /orders", sub: "req_8XyQ5", value: "202 · queued", status: "wait" },
    ],
    appBalance: ["Prepaid balance", "₹4.2L"],
    storeItems: [["Amazon", "API"], ["Flipkart", "API"], ["Myntra", "API"], ["Zomato", "API"], ["PVR", "API"], ["Cleartrip", "API"]],
    device: "admin",
    actions: ["Top up", "Usage"],
  },
  "sales-distribution": {
    kpis: [["Orders booked", "1,258", "+11%"], ["Visits done", "86%", "+4%"], ["Target achieved", "73%", "+9%"]],
    chart: "Secondary sales vs target",
    tableTitle: "Field team today",
    rows: [
      { name: "Rohit Verma", sub: "Beat: Sector 18 · 14 outlets", value: "₹1.8L", status: "ok" },
      { name: "Ankit Jain", sub: "Beat: Civil Lines · 11 outlets", value: "₹1.2L", status: "ok" },
      { name: "Pooja Singh", sub: "Beat: Gomti Nagar · 9 outlets", value: "₹96K", status: "wait" },
      { name: "New scheme", sub: "Monsoon slab offer", value: "Live", status: "new" },
    ],
    appBalance: ["Today's target", "₹2.4L"],
    storeItems: [["Beat plan", "14 outlets"], ["New order", "Book"], ["Collections", "₹42K"], ["Schemes", "3 live"], ["Incentive", "₹6,200"], ["Attendance", "On time"]],
    device: "field",
    actions: ["Start beat", "Book order"],
  },
  "supply-chain": {
    kpis: [["Orders to dispatch", "342", "-12%"], ["Pick accuracy", "99.5%", "+0.4%"], ["Stock value", "₹4.8Cr", "+2%"]],
    chart: "Inbound vs dispatched",
    tableTitle: "Live tasks",
    rows: [
      { name: "Wave #118", sub: "48 orders · Zone B", value: "Picking", status: "wait" },
      { name: "GRN-20931", sub: "Inbound · Dock 2", value: "Received", status: "ok" },
      { name: "SKU PNT-20L", sub: "Below reorder level", value: "Reorder", status: "new" },
      { name: "Load #77", sub: "Carrier cut-off 6 PM", value: "Ready", status: "ok" },
    ],
    appBalance: ["Tasks assigned", "18"],
    storeItems: [["Scan bin", "B-12-04"], ["Pick", "6 items"], ["Pack", "Box M"], ["Dispatch", "Load 77"], ["Cycle count", "Zone C"], ["Returns", "3"]],
    device: "field",
    actions: ["Start task", "Scan"],
  },
  hr: {
    kpis: [["Employees", "1,240", "+32"], ["Attendance today", "94%", "+2%"], ["Rewards this month", "₹3.6L", "+15%"]],
    chart: "Engagement this quarter",
    tableTitle: "Today's moments",
    rows: [
      { name: "Neha Sharma", sub: "Work anniversary · 3 years", value: "₹2,000", status: "ok" },
      { name: "Arjun Mehta", sub: "Birthday", value: "Wishes sent", status: "ok" },
      { name: "Fatima K.", sub: "Leave request · 2 days", value: "Approve", status: "wait" },
      { name: "Payroll", sub: "December run", value: "Ready", status: "new" },
    ],
    appBalance: ["Reward points", "4,200"],
    storeItems: [["Attendance", "Check in"], ["Leave", "12 left"], ["Payslip", "Nov"], ["Rewards", "4,200"], ["Benefits", "Plans"], ["Tax saver", "Plan"]],
    device: "member",
    actions: ["Check in", "Payslip"],
  },
  gifting: {
    kpis: [["Gifts delivered", "8,420", "+22%"], ["On-time delivery", "98%", "+1%"], ["Cities covered", "320", "+18"]],
    chart: "Deliveries this festive season",
    tableTitle: "Order tracker",
    rows: [
      { name: "Diwali hamper - Premium", sub: "1,200 units · Branded", value: "Dispatched", status: "ok" },
      { name: "SuperGift cards", sub: "850 e-cards · Email", value: "Delivered", status: "ok" },
      { name: "Client kits", sub: "60 units · Mumbai", value: "Packing", status: "wait" },
      { name: "New Year kits", sub: "Sample approval", value: "Review", status: "new" },
    ],
    appBalance: ["Budget per gift", "₹1,500"],
    storeItems: [["Dry fruits", "₹1,200"], ["Tech kit", "₹1,499"], ["Sweets box", "₹899"], ["SuperGift", "₹1,000"], ["Wellness", "₹1,350"], ["Diaries", "₹699"]],
    device: "admin",
    actions: ["Track order", "Reorder"],
  },
  development: {
    kpis: [["App users", "48,200", "+21%"], ["Transactions", "1.9L", "+16%"], ["Crash-free", "99.9%", "+0.1%"]],
    chart: "Monthly active users",
    tableTitle: "Live services",
    rows: [
      { name: "Bill payments", sub: "Bharat Connect", value: "Live", status: "ok" },
      { name: "Recharge", sub: "All operators", value: "Live", status: "ok" },
      { name: "Travel", sub: "Flights & hotels", value: "Live", status: "ok" },
      { name: "Gold", sub: "Digital gold", value: "Sprint 6", status: "wait" },
    ],
    appBalance: ["Wallet", "₹24,890"],
    storeItems: [["Bills", "Pay"], ["Recharge", "Mobile"], ["Transfer", "Send"], ["Travel", "Book"], ["Gift cards", "Buy"], ["Gold", "Save"]],
    device: "member",
    actions: ["Add money", "Send"],
  },
};

const API_ENDPOINT: Record<string, [string, string, string]> = {
  "gift-card-api": ["POST /v1/giftcards/orders", '{ "brand": "AMAZON", "amount": 1000 }', '{ "status": "DELIVERED", "code": "XXXX-XXXX" }'],
  "travel-api": ["GET /v1/travel/search", '{ "mode": "FLIGHT|BUS|TRAIN|HOTEL|HOLIDAY|EXPERIENCE", "from": "DEL", "to": "BOM" }', '{ "results": 42, "cheapest": 4890 }'],
  "flights-api": ["GET /v1/flights/search", '{ "from": "DEL", "to": "BOM", "date": "2026-12-20", "adults": 1 }', '{ "results": 38, "cheapest": 4890 }'],
  "bus-api": ["GET /v1/bus/search", '{ "from": "Delhi", "to": "Jaipur", "date": "2026-12-20" }', '{ "results": 64, "seats_left": 212 }'],
  "train-api": ["GET /v1/trains/pnr/XXXX812345", '{}', '{ "status": "CNF", "coach": "B2", "berth": 34 }'],
  "hotels-api": ["GET /v1/hotels/search", '{ "city": "Goa", "checkin": "2026-12-20", "nights": 2 }', '{ "results": 120, "from": 3200 }'],
  "holiday-packages-api": ["GET /v1/holidays/packages", '{ "destination": "Kerala", "nights": 4 }', '{ "packages": 18, "from_per_person": 18900 }'],
  "experiences-api": ["POST /v1/experiences/bookings", '{ "experience": "exp_2041", "slot": "10:00", "guests": 2 }', '{ "status": "CONFIRMED", "ticket": "XXXX" }'],
  "gold-silver-api": ["POST /v1/gold/buy", '{ "amount": 500, "metal": "GOLD" }', '{ "grams": 0.0762, "rate": 6561 }'],
  "merchandise-api": ["POST /v1/merch/orders", '{ "sku": "BOAT-AIRDOPES-141", "qty": 1 }', '{ "status": "SHIPPED", "awb": "XXXX" }'],
  "bbps-api": ["POST /v1/bills/fetch", '{ "biller": "TATA_POWER", "ca": "XXXX1290" }', '{ "due": 1840, "due_date": "2026-12-12" }'],
  "verification-apis": ["POST /v1/verify/pan", '{ "pan": "ABCDE1234F" }', '{ "valid": true, "name_match": 0.98 }'],
  "reward-store": ["POST /v1/sdk/session", '{ "user": "u_8812", "points": 4200 }', '{ "url": "https://store.yourapp.com/s/..." }'],
  payouts: ["POST /v1/payouts", '{ "beneficiary": "ben_8XyQ2", "amount": 2500, "mode": "UPI" }', '{ "status": "SUCCESS", "utr": "XXXX" }'],
  "upi-rewards": ["POST /v1/tokens", '{ "value": 100, "count": 5000, "expiry": "30d" }', '{ "batch": "tok_771", "links": 5000 }'],
  "qr-cashtoken": ["POST /v1/qr/batches", '{ "sku": "FEED-50KG", "value": 50, "count": 20000 }', '{ "batch": "qr_204", "printed": false }'],
};

/* -------------------- frames -------------------- */

function BrowserFrame({ url, children }: { url: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line/15 bg-raise shadow-card">
      <div className="flex items-center gap-2 border-b border-line/10 bg-sunken/60 px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 flex flex-1 items-center gap-1.5 truncate rounded-md bg-base/70 px-2.5 py-1 text-[11px] text-fg/65">
          <Lock className="h-3 w-3" /> {url}
        </span>
        <span className="rounded-full bg-line/10 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-fg/65">Sample data</span>
      </div>
      {children}
    </div>
  );
}

function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-[250px] rounded-[2.2rem] border-[6px] border-[#0B0F0E] bg-[#0B0F0E] shadow-card">
      <div className="overflow-hidden rounded-[1.7rem] bg-base">
        <div className="flex items-center justify-between px-5 pb-1 pt-2 text-[10px] font-semibold text-fg/70">
          <span>9:41</span>
          <span className="h-4 w-16 rounded-full bg-[#0B0F0E]" />
          <span>100%</span>
        </div>
        {children}
      </div>
    </div>
  );
}

const statusChip = (s: Row["status"]) =>
  s === "ok" ? "bg-jade/15 text-jade" : s === "wait" ? "bg-honey/15 text-honey" : "bg-grape/15 text-grape";

/* -------------------- screens -------------------- */

function ConsoleScreen({ c, o, p }: { c: Category; o: Offering; p: CatPreset }) {
  const bars = [38, 52, 44, 66, 58, 74, 81, 69, 88, 92, 84, 96];
  return (
    <BrowserFrame url={`console.budgetree.in/${o.slug}`}>
      <div className="grid grid-cols-1 text-fg sm:grid-cols-[150px_1fr]">
        <aside className="hidden border-r border-line/10 bg-sunken/30 p-3 sm:block">
          <p className="mb-3 text-[11px] font-bold" style={{ color: col(c.tone) }}>
            {o.name}
          </p>
          {["Overview", ...o.features.slice(0, 4).map((f) => f.title)].map((t, i) => (
            <p key={t} className={cn("mb-1 truncate rounded-md px-2 py-1.5 text-[11px]", i === 0 ? "bg-line/10 font-semibold" : "text-fg/70")}>
              {t}
            </p>
          ))}
        </aside>
        <div className="p-4">
          <div className="flex items-center justify-between">
            <p className="flex items-center gap-2 text-sm font-semibold">
              Overview
              <span className="rounded-full bg-line/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-fg/65">Sample data</span>
            </p>
            <div className="flex items-center gap-2 text-fg/60">
              <Search className="h-3.5 w-3.5" />
              <Bell className="h-3.5 w-3.5" />
              <span className="h-6 w-6 rounded-full" style={{ background: bright(c.tone) }} />
            </div>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {p.kpis.map(([l, v, t], i) => (
              <motion.div
                key={l}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="rounded-xl border border-line/10 bg-base/60 p-2.5"
              >
                <p className="truncate text-[10px] text-fg/65">{l}</p>
                <p className="mt-0.5 text-[15px] font-bold">{v}</p>
                <p className={cn("flex items-center gap-0.5 text-[10px] font-semibold", t.startsWith("-") ? "text-jade" : "text-jade")}>
                  {t.startsWith("-") ? <ArrowDownRight className="h-3 w-3" /> : <ArrowUpRight className="h-3 w-3" />} {t}
                </p>
              </motion.div>
            ))}
          </div>
          <div className="mt-3 rounded-xl border border-line/10 bg-base/60 p-3">
            <p className="text-[11px] font-semibold text-fg/70">{p.chart}</p>
            <div className="mt-2 flex h-20 items-end gap-1.5">
              {bars.map((h, i) => (
                <motion.span
                  key={i}
                  className="flex-1 rounded-t-[4px]"
                  style={{ background: i > 8 ? bright(c.tone) : col(c.tone, 0.35) }}
                  initial={{ height: "8%" }}
                  whileInView={{ height: `${h}%` }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.04, duration: 0.6 }}
                />
              ))}
            </div>
          </div>
          <div className="mt-3 rounded-xl border border-line/10 bg-base/60">
            <p className="border-b border-line/10 px-3 py-2 text-[11px] font-semibold text-fg/70">{p.tableTitle}</p>
            {p.rows.map((r, i) => (
              <motion.div
                key={r.name + i}
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.07 }}
                className="flex items-center gap-2 border-b border-line/5 px-3 py-2 last:border-0"
              >
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-[9px] font-bold text-coal" style={{ background: bright(c.tone) }}>
                  {r.name[0]}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[11px] font-semibold">{r.name}</span>
                  <span className="block truncate text-[10px] text-fg/65">{r.sub}</span>
                </span>
                <span className="text-[11px] font-semibold">{r.value}</span>
                <span className={cn("rounded-full px-1.5 py-0.5 text-[9px] font-semibold", statusChip(r.status))}>
                  {r.status === "ok" ? "Done" : r.status === "wait" ? "Pending" : "New"}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

function AppScreen({ c, o, p, d }: { c: Category; o: Offering; p: CatPreset; d: OfferingDetails }) {
  // field apps show the day's tasks; member apps show the product's own capabilities
  const field = p.device === "field";
  const caps = (d.capabilities ?? []).filter((x) => x.length <= 28);
  const tiles = (field || caps.length < 3 ? p.storeItems.map((x) => x[0]) : caps).slice(0, 6);
  const list = field ? p.rows.map((r) => r.name + " - " + r.value) : d.useCases?.length ? d.useCases.map((u) => u.title) : o.features.map((f) => f.title);
  return (
    <PhoneFrame>
      <div className="px-4 pb-5">
        <div className="mt-2 rounded-2xl p-4 text-coal" style={{ background: `linear-gradient(135deg, ${bright(c.tone)}, ${bright(c.tone)}aa)` }}>
          <p className="text-[10px] font-semibold opacity-70">{o.name}</p>
          <p className="mt-1 text-[11px] opacity-70">{p.appBalance[0]}</p>
          <p className="text-2xl font-bold">{p.appBalance[1]}</p>
          <div className="mt-2 flex gap-1.5">
            <span className="rounded-full bg-coal px-2.5 py-1 text-[9px] font-bold text-paper">{p.actions[0]}</span>
            <span className="rounded-full bg-white/60 px-2.5 py-1 text-[9px] font-bold">{p.actions[1]}</span>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {tiles.map((t, i) => (
            <motion.div
              key={t}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="flex h-[62px] flex-col items-center justify-center rounded-xl border border-line/10 bg-raise px-1 text-center"
            >
              <span className="mb-1 h-5 w-5 rounded-md" style={{ background: col(c.tone, 0.2) }} />
              <span className="line-clamp-2 text-[9px] font-semibold leading-tight text-fg/75">{t}</span>
            </motion.div>
          ))}
        </div>
        <p className="mt-4 text-[11px] font-semibold text-fg/70">For you</p>
        {list.slice(0, 3).map((t, i) => (
          <div key={t} className="mt-2 flex items-center gap-2 rounded-xl border border-line/10 bg-raise px-3 py-2">
            <span className="h-7 w-7 shrink-0 rounded-lg" style={{ background: col(c.tone, 0.15 + i * 0.05) }} />
            <span className="min-w-0 flex-1 truncate text-[11px] font-medium text-fg/80">{t}</span>
            <ChevronRight className="h-3.5 w-3.5 text-fg/65" />
          </div>
        ))}
      </div>
    </PhoneFrame>
  );
}

function CatalogueScreen({ c, o, p }: { c: Category; o: Offering; p: CatPreset }) {
  const colors = ["#ff9900", "#2874f0", "#e1306c", "#fc8019", "#F5B82E", "#22c55e"];
  return (
    <BrowserFrame url={`store.yourbrand.com`}>
      <div className="p-4 text-fg">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold">{o.name}</p>
          <span className="rounded-full px-2.5 py-1 text-[10px] font-bold text-coal" style={{ background: bright(c.tone) }}>
            {p.appBalance[0]}: {p.appBalance[1]}
          </span>
        </div>
        <div className="mt-3 flex gap-1.5 overflow-hidden">
          {["All", "Gift cards", "Travel", "Gold", "Merchandise", "Bills"].map((t, i) => (
            <span key={t} className={cn("whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-medium", i === 0 ? "bg-coal text-paper" : "bg-line/10 text-fg/60")}>
              {t}
            </span>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {p.storeItems.map(([n, v], i) => (
            <motion.div
              key={n}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ y: -3 }}
              className="overflow-hidden rounded-xl border border-line/10 bg-base/60"
            >
              <div className="grid h-14 place-items-center text-[11px] font-bold text-white" style={{ background: colors[i % colors.length] }}>
                {n}
              </div>
              <div className="flex items-center justify-between px-2 py-1.5">
                <span className="text-[10px] font-semibold">{v}</span>
                <span className="rounded-md bg-line/10 px-1.5 py-0.5 text-[9px] font-semibold text-fg/60">Redeem</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </BrowserFrame>
  );
}

function ApiScreen({ c, o }: { c: Category; o: Offering }) {
  const ep = API_ENDPOINT[o.slug] ?? [`POST /v1/${o.slug}`, '{ "reference": "ref_771" }', '{ "status": "SUCCESS" }'];
  const [n, setN] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setN((v) => (v >= 6 ? 0 : v + 1)), 700);
    return () => window.clearInterval(id);
  }, []);
  const lines = [
    { t: ep[0], cls: "text-azure" },
    { t: "Authorization: Bearer ••••••", cls: "text-white/45" },
    { t: "X-Signature: ••••••", cls: "text-white/45" },
    { t: ep[1], cls: "text-white/85" },
    { t: "", cls: "" },
    { t: "200 OK · signed · 142 ms", cls: "text-mint" },
    { t: ep[2], cls: "" },
  ];
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0C1512] shadow-card">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <span className="text-[11px] font-semibold text-white/70">{o.name} · Sandbox</span>
        <span className="rounded-full bg-white/10 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-white/50">Sample data</span>
      </div>
      <pre className="min-h-[230px] p-4 font-mono text-[12px] leading-6">
        {lines.slice(0, n + 1).map((l, i) => (
          <motion.p key={i} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} className={l.cls} style={i === 6 ? { color: bright(c.tone) } : undefined}>
            {l.t || " "}
          </motion.p>
        ))}
      </pre>
    </div>
  );
}

function FlowScreen({ c, o }: { c: Category; o: Offering }) {
  return (
    <BrowserFrame url={`console.budgetree.in/${o.slug}/workflow`}>
      <div className="p-5 text-fg">
        <p className="text-sm font-semibold">How {o.name} runs</p>
        <div className="mt-4 space-y-2.5">
          {o.steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="flex items-center gap-3 rounded-xl border border-line/10 bg-base/60 p-3"
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-xs font-bold text-coal" style={{ background: bright(c.tone) }}>
                {i + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[12px] font-semibold">{s.title}</span>
                <span className="block truncate text-[11px] text-fg/65">{s.desc}</span>
              </span>
              {i < 2 ? (
                <CheckCircle2 className="h-4 w-4 text-jade" />
              ) : i === 2 ? (
                <Clock className="h-4 w-4 animate-pulse text-honey" />
              ) : (
                <span className="h-4 w-4 rounded-full border-2 border-line/20" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </BrowserFrame>
  );
}

/* -------------------- choose screens per product -------------------- */

export type ScreenDef = { key: string; label: string; caption: string; icon?: LucideIcon; render: () => React.ReactNode };

const API_LIKE = new Set(["gift-card-api", "travel-api", "flights-api", "bus-api", "train-api", "hotels-api", "holiday-packages-api", "experiences-api", "gold-silver-api", "merchandise-api", "bbps-api", "verification-apis"]);
const STORE_LIKE = new Set(["reward-store", "self-serve-portal", "gift-card-api", "merchandise-api", "corporate-gifting", "festive-gifting", "supergift", "siripay-reward-card", "rewardx", "customer-loyalty", "loyaltyx"]);
const SDK_LIKE = new Set(["reward-store", "upi-rewards", "qr-cashtoken", "payouts"]);

export function screensFor(c: Category, o: Offering, d: OfferingDetails): ScreenDef[] {
  const p = PRESETS[c.slug] ?? PRESETS.rewards;
  const out: ScreenDef[] = [];
  const who = p.device === "field" ? "Field app" : p.device === "member" ? "Member app" : "Mobile view";

  const travel = TRAVEL_MODE_BY_SLUG[o.slug];
  if (travel) {
    out.push({
      key: "booking",
      label: "Booking flow",
      caption: "What your users see - search, compare and book in a few taps.",
      render: () => (
        <div className="mx-auto w-full max-w-[520px]">
          <TravelVisual mode={travel === "all" ? undefined : travel} />
        </div>
      ),
    });
  }

  if (API_LIKE.has(o.slug)) {
    out.push({ key: "api", label: "API console", caption: "Signed requests, clear responses and webhooks for every state change.", render: () => <ApiScreen c={c} o={o} /> });
    out.push({ key: "console", label: "Usage dashboard", caption: "Track calls, success rates and latency in real time.", render: () => <ConsoleScreen c={c} o={o} p={p} /> });
    if (STORE_LIKE.has(o.slug)) out.push({ key: "store", label: "Catalogue", caption: "The catalogue your users see once the API is live.", render: () => <CatalogueScreen c={c} o={o} p={p} /> });
    return out;
  }

  out.push({ key: "console", label: c.slug === "supply-chain" || c.slug === "sales-distribution" ? "Manager dashboard" : "Admin console", caption: `Everything about ${o.name} on one screen - live numbers, activity and actions.`, render: () => <ConsoleScreen c={c} o={o} p={p} /> });
  if (STORE_LIKE.has(o.slug)) out.push({ key: "store", label: "Redemption store", caption: "What your users see - every reward, one tap to redeem.", render: () => <CatalogueScreen c={c} o={o} p={p} /> });
  out.push({ key: "app", label: who, caption: `${o.name} in your users' pocket - simple, fast and branded.`, render: () => <AppScreen c={c} o={o} p={p} d={d} /> });
  if (SDK_LIKE.has(o.slug)) out.push({ key: "api", label: "API & SDK", caption: "Automate it from your own systems.", render: () => <ApiScreen c={c} o={o} /> });
  out.push({ key: "flow", label: "Workflow", caption: "Each step tracked from setup to results.", render: () => <FlowScreen c={c} o={o} /> });
  return out;
}

/* -------------------- gallery -------------------- */

export function ScreenGallery({ screens, tone }: { screens: ScreenDef[]; tone: string }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const id = window.setTimeout(() => setI((v) => (v + 1) % screens.length), 6000);
    return () => window.clearTimeout(id);
  }, [i, paused, screens.length]);
  const s = screens[i];
  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} className="grid gap-8 lg:grid-cols-[300px_1fr] lg:items-center">
      <div className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
        {screens.map((x, k) => (
          <button
            key={x.key}
            onClick={() => setI(k)}
            className={cn(
              "relative shrink-0 overflow-hidden rounded-2xl border px-4 py-3.5 text-left transition",
              k === i ? "border-line/20 bg-raise shadow-card" : "border-transparent hover:bg-line/5"
            )}
          >
            <span className="flex items-center gap-2.5">
              <span className="grid h-7 w-7 place-items-center rounded-lg text-[11px] font-bold" style={{ background: k === i ? bright(tone) : col("line", 0.08), color: k === i ? "#0B0F0E" : undefined }}>
                {k + 1}
              </span>
              <span className={cn("text-sm font-semibold", k === i ? "text-fg" : "text-fg/60")}>{x.label}</span>
            </span>
            {k === i && <span className="mt-1.5 hidden text-xs leading-snug text-fg/70 lg:block">{x.caption}</span>}
            {k === i && !paused && (
              <motion.span
                key={`bar-${i}`}
                className="absolute bottom-0 left-0 h-[2px]"
                style={{ background: col(tone) }}
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 6, ease: "linear" }}
              />
            )}
          </button>
        ))}
      </div>
      <div className="relative">
        <div className="pointer-events-none absolute -inset-10 rounded-full opacity-60 blur-3xl" style={{ background: col(tone, 0.18) }} />
        <AnimatePresence mode="wait">
          <motion.div
            key={s.key}
            initial={{ opacity: 0, y: 20, rotateX: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.98 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
            style={{ transformPerspective: 1200 }}
          >
            {s.render()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
