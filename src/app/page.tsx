"use client";

import { useEffect, useState } from "react";
import Hero from "@/components/Hero";
import { LogoMarquee } from "@/components/Marquee";
import WhyUs from "@/components/WhyUs";
import SiriPay from "@/components/SiriPay";
import Faq from "@/components/Faq";
import CtaFooter from "@/components/CtaFooter";
import dynamic from "next/dynamic";
import LazyMount from "@/components/LazyMount";

/* heavy interactive sections load on demand (keeps phones fast) */
const TryItLive = dynamic(() => import("@/components/TryItLive"));
const BrandShowcase = dynamic(() => import("@/components/BrandShowcase"));
import {
  DevSection,
  Industries,
  PlatformOrbit,
  StatsBand,
  TrustBand,
} from "@/components/portfolio/HomeSections";

export default function Home() {
  /* The site-wide loading screen (root layout) fires "bt:preloaded" when it
     closes; the hero remounts then so its intro animation is seen. */
  const [heroKey, setHeroKey] = useState("ready");
  useEffect(() => {
    const on = () => setHeroKey("after-preload");
    window.addEventListener("bt:preloaded", on);
    return () => window.removeEventListener("bt:preloaded", on);
  }, []);

  return (
    <>
      <main>
        <Hero key={heroKey} />
        <LogoMarquee />
        <StatsBand />
        <PlatformOrbit />
        <LazyMount id="try" minHeight={1100}>
          <TryItLive />
        </LazyMount>
        <WhyUs />
        <section className="border-y border-line/10 bg-raise/40 py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <LazyMount minHeight={1100}>
              <BrandShowcase />
            </LazyMount>
          </div>
        </section>
        <Industries />
        <LazyMount minHeight={900}>
          <DevSection />
        </LazyMount>
        <SiriPay />
        <TrustBand />
        <Faq />
        <CtaFooter />
      </main>
    </>
  );
}
