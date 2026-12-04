"use client";

import { Sparkle } from "lucide-react";
import { Reveal, cn } from "./ui";

type Brand = { name: string; logo: string; label?: boolean; size?: string };

/* Logos taken from the old budgetree.in, stored locally in /public/images/logos
   so they keep working after the old site goes away. */
const L = (f: string) => `/images/logos/${f}`;

const PARTNERS: Brand[] = [
  { name: "Lifestyle", logo: L("lifestyle.svg"), size: "h-12 max-w-[200px]" },
  { name: "Pine Labs", logo: L("pinelabs.png") },
  { name: "IDFC FIRST Bank", logo: L("idfc.svg") },
  { name: "DBS Bank", logo: L("dbs.svg") },
  { name: "Razorpay", logo: L("razorpay.svg") },
  { name: "Amazon", logo: L("amazon.svg") },
  { name: "Flipkart", logo: L("flipkart.png"), size: "h-24 max-w-[230px]" },
  { name: "Google Wallet", logo: L("googlewallet.jpg"), label: true },
  { name: "Myntra", logo: L("myntra.png") },
  { name: "slice", logo: L("slice.svg") },
];

const CLIENTS: Brand[] = [
  { name: "JSW Paints", logo: L("jswpaints.svg") },
  { name: "Mahindra", logo: L("mahindra.png"), size: "h-16 max-w-[200px]" },
  { name: "Cyclotron", logo: L("cyclotron.png"), size: "h-12 max-w-[210px]" },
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
  { name: "Omnism", logo: L("omnism.jpg"), label: true, size: "h-12 rounded-xl" },
];

function PartnerLogo({ brand }: { brand: Brand }) {
  return (
    <div className="flex h-full w-full items-center justify-center gap-3 px-6">
      <img
        src={brand.logo}
        alt={brand.name}
        loading="eager"
        decoding="async"
        className={cn("block w-auto object-contain", brand.size ?? (brand.label ? "h-12" : "h-14 max-w-[200px]"))}
      />
      {brand.label && <span className="text-lg font-semibold text-[#3c4043]">{brand.name}</span>}
    </div>
  );
}

function MoreTile() {
  return (
    <div className="flex h-[112px] w-[220px] shrink-0 items-center justify-center rounded-[22px] border border-dashed border-[#AEB6BD] bg-white text-[15px] font-semibold text-[#3d4650] sm:h-[128px]">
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
              <div key={brand.name} className="group flex h-[112px] w-[260px] shrink-0 items-center justify-center rounded-[22px] border border-[#E1E5E9] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:h-[128px] sm:w-[280px]">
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
    <section className="relative overflow-hidden border-y border-line/10 bg-raise/40 py-14 sm:py-20">
      {/* Partners heading and row */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mb-9 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-acc">
            Our trusted network
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-fg sm:text-4xl lg:text-5xl">
            Trusted by Partners Across India
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-fg/65 sm:text-base">
            Growing together with partners powering digital rewards, loyalty and payouts.
          </p>
        </Reveal>
      </div>
      <BrandRow brands={PARTNERS} />

      {/* Clear visual separation for the enterprise logo row */}
      <div className="mx-auto mt-12 max-w-7xl px-4 sm:mt-16 sm:px-6">
        <div className="h-px w-full bg-line/15" />
        <Reveal className="mb-9 mt-12 text-center sm:mt-14">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-acc">
            Trusted by 250+ enterprises
          </p>
          <h3 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-fg sm:text-3xl lg:text-4xl">
            Leading Enterprises Choose Budgetree
          </h3>
          <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-fg/65 sm:text-base">
            Leading brands across BFSI, retail and technology run rewards on Budgetree.
          </p>
        </Reveal>
      </div>
      <BrandRow brands={CLIENTS} reverse />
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
