"use client";

import { useEffect, useState } from "react";
import Hero from "@/components/Hero";
import { LogoMarquee } from "@/components/Marquee";
import WhyUs from "@/components/WhyUs";
import LaunchSteps from "@/components/LaunchSteps";
import Calculator from "@/components/Calculator";
import SiriPay from "@/components/SiriPay";
import Faq from "@/components/Faq";
import CtaFooter from "@/components/CtaFooter";
import PortfolioTabs from "@/components/portfolio/PortfolioTabs";
import TryItLive from "@/components/TryItLive";
import BrandShowcase from "@/components/BrandShowcase";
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
        <PortfolioTabs />
        <TryItLive />
        <WhyUs />
        <section className="border-y border-line/10 bg-raise/40 py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <BrandShowcase />
          </div>
        </section>
        <Industries />
        <LaunchSteps />
        <DevSection />
        <Calculator />
        <SiriPay />
        <TrustBand />
        <Faq />
        <CtaFooter />
      </main>
    </>
  );
}
