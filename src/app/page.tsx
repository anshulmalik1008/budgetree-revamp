"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import Preloader from "@/components/Preloader";
import Hero from "@/components/Hero";
import LiveTicker from "@/components/LiveTicker";
import { LogoMarquee, Strip } from "@/components/Marquee";
import WhyUs from "@/components/WhyUs";
import LaunchSteps from "@/components/LaunchSteps";
import Calculator from "@/components/Calculator";
import Testimonials from "@/components/Testimonials";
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
  /* The page is always rendered (so search engines and slow devices get the
     full content); the preloader only overlays it on the first visit of a
     session. The hero remounts after the overlay so its intro still plays. */
  const [loading, setLoading] = useState(false);
  const [heroKey, setHeroKey] = useState("ready");
  const done = useCallback(() => {
    setLoading(false);
    setHeroKey("after-preload");
  }, []);

  useEffect(() => {
    try {
      if (!sessionStorage.getItem("bt-seen")) {
        sessionStorage.setItem("bt-seen", "1");
        setLoading(true);
      }
    } catch {
      /* storage blocked - skip preloader */
    }
  }, []);

  useEffect(() => {
    document.body.style.overflow = loading ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [loading]);

  return (
    <>
      <AnimatePresence>{loading && <Preloader onDone={done} />}</AnimatePresence>

      <main>
        <Hero key={heroKey} />
        <LiveTicker />
        <LogoMarquee />
        <StatsBand />
        <PlatformOrbit />
        <Strip
          dark
          items={["Loyalty", "Rewards", "Payouts", "Bill Pay", "APIs", "Fintech Apps", "HRMS", "Gifting"]}
        />
        <PortfolioTabs />
        <WhyUs />
        <Industries />
        <LaunchSteps />
        <DevSection />
        <Strip
          outline
          items={["250+ enterprises", "10M+ rewards", "500+ brands", "Since 2019"]}
        />
        <Calculator />
        <Testimonials />
        <SiriPay />
        <TrustBand />
        <Faq />
        <CtaFooter />
      </main>
    </>
  );
}
