"use client";

import { Sparkle } from "lucide-react";
import { Reveal, cn } from "./ui";

type Brand = { name: string; logo: string; label?: boolean; size?: string };

/* Logos taken from the old budgetree.in, stored locally in /public/images/logos
   so they keep working after the old site goes away. */
const L = (f: string) => `/images/logos/${f}`;

const PARTNERS: Brand[] = [
  { name: "Lifestyle", logo: L("lifestyle.svg"), size: "h-9 max-w-[160px] sm:h-10" },
  { name: "Pine Labs", logo: L("pinelabs.png") },
  { name: "IDFC FIRST Bank", logo: L("idfc.svg") },
  { name: "DBS Bank", logo: L("dbs.svg") },
  { name: "Razorpay", logo: L("razorpay.svg") },
  { name: "Amazon", logo: L("amazon.svg") },
  { name: "Flipkart", logo: L("flipkart.png"), size: "h-[72px] max-w-[170px] sm:h-20" },
  { name: "Google Wallet", logo: L("googlewallet.jpg"), label: true },
  { name: "Myntra", logo: L("myntra.png") },
  { name: "slice", logo: L("slice.svg") },
];

const CLIENTS: Brand[] = [
  { name: "JSW Paints", logo: L("jswpaints.svg") },
  { name: "Mahindra", logo: L("mahindra.png"), size: "h-12 max-w-[160px] sm:h-14" },
  { name: "Cyclotron", logo: L("cyclotron.png"), size: "h-9 max-w-[165px] sm:h-10" },
  { name: "Cipla", logo: L("cipla.svg") },
  { name: "Astral Pipes", logo: L("astral.png") },
  { name: "Red FM", logo: L("redfm.png") },
  { name: "Lava", logo: L("lava.jpg") },
  { name: "IRCON", logo: L("ircon.png") },
  { name: "Welspun", logo: L("welspun.png") },
  { name: "Sky Decor", logo: L("skydecor.png") },
  { name: "Aranca", logo: L("aranca.png") },
  { name: "SKCO Paints", logo: L("skco.png") },
  { name: "Kaavya", logo: L("kaavya.png") },
  { name: "GroundTruth", logo: L("groundtruth.svg") },
  { name: "Omnism", logo: L("omnism.jpg"), label: true, size: "h-9 rounded-lg sm:h-10" },
];

function PartnerLogo({ brand }: { brand: Brand }) {
  return (
    <div className="flex h-full w-full items-center justify-center gap-2.5 px-4">
      <img
        src={brand.logo}
        alt={brand.name}
        loading="eager"
        decoding="async"
        className={cn("block w-auto object-contain", brand.size ?? (brand.label ? "h-9 sm:h-10" : "h-10 max-w-[150px] sm:h-11 sm:max-w-[170px]"))}
      />
      {brand.label && <span className="text-[15px] font-semibold text-[#3c4043]">{brand.name}</span>}
    </div>
  );
}

function MoreTile() {
  return (
    <div className="flex h-[84px] w-[170px] shrink-0 items-center justify-center rounded-2xl border border-dashed border-[#AEB6BD] bg-white text-[14px] font-semibold text-[#3d4650] sm:h-[96px] sm:w-[190px]">
      + many more
    </div>
  );
}

function BrandRow({ brands, reverse = false }: { brands: Brand[]; reverse?: boolean }) {
  return (
    <div className="marquee-paused overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
      <div className={cn("flex w-max py-2 will-change-transform", reverse ? "animate-marquee-rev" : "animate-marquee-slow")}>
        {[0, 1].map((copy) => (
          <div key={copy} className="flex gap-4 pr-4" aria-hidden={copy === 1}>
            {brands.map((brand) => (
              <div key={brand.name} className="group flex h-[84px] w-[190px] shrink-0 items-center justify-center rounded-2xl border border-[#E1E5E9] bg-white px-2 shadow-[0_6px_20px_-12px_rgba(0,0,0,0.25)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_30px_-14px_rgba(37,99,235,0.35)] sm:h-[96px] sm:w-[220px]">
                <PartnerLogo brand={brand} />
              </div>
            ))}
            <MoreTile />
          </div>
        ))}
      </div>
    </div>
  );
}

export function LogoMarquee() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
          <span className="bt-pill">
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            Our network
          </span>
          <h2 className="mt-5 font-display text-3xl font-bold leading-[1.1] tracking-[-0.02em] text-fg sm:text-5xl">
            Trusted by <span className="bt-grad-text">250+ enterprises</span> across India
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-fg/60 sm:text-base">
            Leading brands across BFSI, retail, manufacturing and technology run their rewards, loyalty and payouts on Budgetree.
          </p>
        </Reveal>
      </div>
      <p className="mb-3 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-fg/40">Clients</p>
      <BrandRow brands={CLIENTS} />
      <p className="mb-3 mt-8 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-fg/40 sm:mt-10">Partners</p>
      <BrandRow brands={PARTNERS} reverse />
    </section>
  );
}

/* Existing ribbon animations preserved */
export function Strip({
  items,
  dark = false,
  reverse = false,
  fast = false,
  outline = false,
}: {
  items: string[];
  dark?: boolean;
  reverse?: boolean;
  fast?: boolean;
  outline?: boolean;
}) {
  const list = [...items, ...items, ...items, ...items];
  return (
    <div
      className={cn(
        "overflow-hidden border-y py-4 sm:py-5",
        dark ? "border-coal/10 bg-volt" : "border-line/10 bg-sunken/60"
      )}
    >
      <div
        className={cn(
          "flex w-max items-center gap-6 pr-6 will-change-transform sm:gap-10 sm:pr-10",
          reverse
            ? "animate-marquee-rev"
            : fast
              ? "animate-marquee-fast"
              : "animate-marquee"
        )}
      >
        {list.map((t, i) => (
          <span key={i} className="flex items-center gap-6 sm:gap-10">
            <span
              className={cn(
                "whitespace-nowrap font-display text-xl font-bold uppercase tracking-wide sm:text-2xl",
                dark ? "text-coal" : outline ? "text-stroke" : "text-fg/90"
              )}
            >
              {t}
            </span>
            <Sparkle
              className={cn(
                "h-5 w-5 shrink-0",
                dark ? "fill-coal text-coal" : "fill-acc text-acc"
              )}
            />
          </span>
        ))}
      </div>
    </div>
  );
}
