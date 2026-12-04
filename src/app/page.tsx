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
        <WhyUs />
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
