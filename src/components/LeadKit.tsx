"use client";

/* Shared building blocks for every lead form on the site (demo, contact,
   the inline "Talk to us" form on product and industry pages).
   Only verified Budgetree contact details are used here. */

import { ChevronDown, Mail, MapPin, Phone, LifeBuoy, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/components/ui";
import { INDUSTRIES_FULL } from "@/data/industries";

export const CONTACT = {
  sales: "sales@budgetree.in",
  support: "support@budgetree.in",
  phone: "+91 91939 11100",
  phoneHref: "tel:+919193911100",
  city: "Greater Noida, Uttar Pradesh, India",
  social: [
    { name: "LinkedIn", href: "https://www.linkedin.com/company/budgetreeofficial/" },
    { name: "Instagram", href: "https://www.instagram.com/budgetree/" },
    { name: "Facebook", href: "https://www.facebook.com/Budgetree/" },
  ],
};

/* What a lead can ask about - mirrors the platform categories */
export const INTERESTS = [
  "Loyalty",
  "Rewards",
  "Corporate Gifting",
  "Payments & Payouts",
  "APIs & Integrations",
  "Sales & Distribution",
  "Supply Chain & ERP",
  "HR & People",
  "Custom Development",
] as const;

/* map a category slug or product name to an interest chip */
export function interestFor(hint: string | null | undefined): string | null {
  if (!hint) return null;
  const h = hint.toLowerCase();
  const pairs: Array<[RegExp, string]> = [
    [/loyal|dealer|retailer|influencer|scheme|vyapaar|channel/, "Loyalty"],
    [/reward|redemption|cashtoken|qr|upi reward|gift card api|voucher|card/, "Rewards"],
    [/gift|supergift|hamper|festive/, "Corporate Gifting"],
    [/payout|payment|bbps|bill|recharge|pay/, "Payments & Payouts"],
    [/api|verification|travel|flight|hotel|bus|train|holiday|experience|integration/, "APIs & Integrations"],
    [/sales|distribution|fsa|crm|dms|rms|field/, "Sales & Distribution"],
    [/erp|supply|inventory|order/, "Supply Chain & ERP"],
    [/hr|employee|people|engage|payroll/, "HR & People"],
    [/develop|software|app|fintech/, "Custom Development"],
  ];
  return pairs.find(([re]) => re.test(h))?.[1] ?? null;
}

export const ROLES = [
  "Founder / CXO",
  "Sales & channel",
  "Marketing",
  "HR & people",
  "Finance",
  "Product & technology",
  "Procurement & admin",
  "Other",
];

export const SIZES = ["1-50", "51-200", "201-1,000", "1,001-5,000", "5,000+"];

export const INDUSTRY_NAMES = [...INDUSTRIES_FULL.map((i) => i.name), "Other"];

/* Indian mobile (10 digits starting 6-9, optional +91/0) or any international number */
export function phoneError(v: string, required = true): string {
  const raw = v.replace(/[\s()-]/g, "");
  if (!raw) return required ? "Please share a phone number." : "";
  if (/^(\+?91|0)?[6-9]\d{9}$/.test(raw)) return "";
  if (/^\+(?!91)\d{7,15}$/.test(raw)) return "";
  return "Please enter a valid 10-digit mobile number.";
}

const PERSONAL = /@(gmail|yahoo|hotmail|outlook|live|icloud|rediffmail|ymail|aol|proton(mail)?)\./i;
export const isPersonalEmail = (v: string) => PERSONAL.test(v);

export const fieldCls =
  "peer w-full rounded-2xl border border-line/15 bg-base/70 px-4 pb-2.5 pt-6 text-[15px] text-fg outline-none transition placeholder:text-transparent focus:border-electric/60 focus:ring-4 focus:ring-electric/10";

/* Input with a floating label - works for input, select and textarea */
export function Field({
  label,
  icon: Icon,
  error,
  hint,
  className,
  children,
}: {
  label: string;
  icon?: LucideIcon;
  error?: string;
  hint?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <label className={cn("relative block", className)}>
      {children}
      <span className="pointer-events-none absolute left-4 top-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-fg/65">
        {Icon && <Icon className="h-3 w-3" />}
        {label}
      </span>
      {error ? (
        <span className="mt-1.5 block text-xs font-semibold text-red-500">{error}</span>
      ) : hint ? (
        <span className="mt-1.5 block text-xs text-fg/65">{hint}</span>
      ) : null}
    </label>
  );
}

export function SelectField({
  label,
  value,
  onChange,
  options,
  placeholder,
  className,
  name,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: readonly string[];
  placeholder?: string;
  className?: string;
  name?: string;
}) {
  return (
    <Field label={label} className={className}>
      <select name={name} value={value} onChange={(e) => onChange(e.target.value)} className={cn(fieldCls, "appearance-none pr-10", !value && "text-fg/60")}>
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((o) => (
          <option key={o} value={o} className="bg-raise text-fg">
            {o}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-4 top-[1.35rem] h-4 w-4 text-fg/60" />
    </Field>
  );
}

/* Multi-select chips */
export function Chips({
  options,
  value,
  onToggle,
}: {
  options: readonly string[];
  value: string[];
  onToggle: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => {
        const on = value.includes(o);
        return (
          <button
            key={o}
            type="button"
            aria-pressed={on}
            onClick={() => onToggle(o)}
            className={cn(
              "rounded-full border px-3.5 py-2 text-[13px] font-semibold transition",
              on ? "border-electric bg-electric text-white shadow-[0_6px_20px_-8px_rgba(37,99,235,.7)]" : "border-line/15 bg-base/60 text-fg/65 hover:border-electric/40 hover:text-fg"
            )}
          >
            {o}
          </button>
        );
      })}
    </div>
  );
}

/* Certifications strip used beside every form */
export function TrustRow({ dark = false }: { dark?: boolean }) {
  const items = [
    { src: "/images/recognition/iso-27001-certificate.webp", t: "ISO/IEC 27001:2022", s: "Information security" },
    { src: "/images/recognition/face-member.webp", t: "FACE member", s: "RBI-recognised fintech SRO" },
    { src: "/images/recognition/dpiit.webp", t: "DPIIT recognised", s: "Startup India" },
  ];
  return (
    <div className="grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-3">
      {items.map((i) => (
        <div key={i.t} className={cn("flex items-center gap-3 rounded-2xl border p-3 min-[420px]:flex-col min-[420px]:items-start", dark ? "border-white/10 bg-white/[0.04]" : "border-line/10 bg-raise/80")}>
          <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-xl border border-black/5 bg-white p-0.5">
            <img src={i.src} alt={i.t} loading="lazy" className="h-full w-full object-contain" />
          </span>
          <span className="min-w-0">
            <span className={cn("block text-[13px] font-bold leading-tight", dark ? "text-white" : "text-fg")}>{i.t}</span>
            <span className={cn("block text-[11px] leading-snug", dark ? "text-white/55" : "text-fg/65")}>{i.s}</span>
          </span>
        </div>
      ))}
    </div>
  );
}

export function ContactLines({ dark = false }: { dark?: boolean }) {
  const rows = [
    { icon: Mail, t: CONTACT.sales, s: "Sales, demos & partnerships", href: `mailto:${CONTACT.sales}` },
    { icon: LifeBuoy, t: CONTACT.support, s: "Help for existing clients", href: `mailto:${CONTACT.support}` },
    { icon: Phone, t: CONTACT.phone, s: "Call our team", href: CONTACT.phoneHref },
    { icon: MapPin, t: "Greater Noida, India", s: "Head office", href: undefined },
  ];
  return (
    <ul className="grid gap-2.5 sm:grid-cols-2">
      {rows.map((r) => {
        const inner = (
          <>
            <span className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-xl", dark ? "bg-white/10 text-white" : "bg-electric/10 text-electric")}>
              <r.icon className="h-[18px] w-[18px]" />
            </span>
            <span className="min-w-0">
              <span className={cn("block truncate text-sm font-bold", dark ? "text-white" : "text-fg")}>{r.t}</span>
              <span className={cn("block text-xs", dark ? "text-white/55" : "text-fg/65")}>{r.s}</span>
            </span>
          </>
        );
        const cls = cn("flex items-center gap-3 rounded-2xl border p-3 transition", dark ? "border-white/10 bg-white/[0.04] hover:border-white/25" : "border-line/10 bg-raise/80 hover:border-electric/40");
        return <li key={r.t}>{r.href ? <a href={r.href} className={cls}>{inner}</a> : <div className={cls}>{inner}</div>}</li>;
      })}
    </ul>
  );
}
