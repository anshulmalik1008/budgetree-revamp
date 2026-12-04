"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Award, Trophy } from "lucide-react";
import { EASE } from "./ui";
import Logo from "./Logo";

/* Full-screen loading screen shown on every full page load (reload, first
   visit, opening any URL). Client-side navigation inside the site does not
   show it again because it lives in the root layout.
   The page underneath is always rendered, so SEO and slow devices are safe;
   a CSS fallback (bt-pl-fallback in globals.css) hides it if JS never runs. */

const LETTERS = "budgetree".split("");

type Badge = {
  title: string;
  sub: string;
  img?: string;
  img2?: string;
  round?: boolean;
};

/* Awards, certifications and recognitions */
const BADGES: Badge[] = [
  {
    title: "Outlook Business Spotlight",
    sub: "Indo Global Awards - Excellence in Employee & Customer Engagement",
    img: "/images/recognition/outlook-award.webp",
    round: true,
  },
  {
    title: "ISO/IEC 27001:2022",
    sub: "Certified information security",
    img: "/images/iso-27001-2022-badge.svg",
  },
  {
    title: "DPIIT Recognised",
    sub: "Startup India, Govt. of India",
    img: "/images/recognition/dpiit.webp",
  },
  {
    title: "Member of FACE",
    sub: "RBI-recognised fintech SRO",
    img: "/images/recognition/face-member.webp",
    round: true,
  },
  {
    title: "IITF 2026 Exhibitor",
    sub: "ITPO, Bharat Mandapam, New Delhi",
    img: "/images/recognition/itpo.webp",
    img2: "/images/recognition/iitf-2026.webp",
  },
  { title: "ET Now Tech Awards", sub: "2025" },
  { title: "CHRO Employers of the Future", sub: "2024" },
];

function BadgeChip({ b }: { b: Badge }) {
  return (
    <div className="flex h-[64px] shrink-0 items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] py-2 pl-2 pr-4 backdrop-blur sm:h-[72px]">
      <div className="flex h-full shrink-0 items-center gap-1 rounded-xl bg-white px-2">
        {b.img ? (
          <>
            <img
              src={b.img}
              alt=""
              className={
                b.round
                  ? "h-[44px] w-[44px] object-contain sm:h-[52px] sm:w-[52px]"
                  : "h-[30px] w-auto max-w-[96px] object-contain sm:h-[36px]"
              }
              draggable={false}
              decoding="async"
            />
            {b.img2 && (
              <img
                src={b.img2}
                alt=""
                className="h-[38px] w-auto object-contain sm:h-[46px]"
                draggable={false}
                decoding="async"
              />
            )}
          </>
        ) : (
          <span className="grid h-[44px] w-[44px] place-items-center rounded-lg bg-[#FFF4D6] sm:h-[52px] sm:w-[52px]">
            <Trophy className="h-6 w-6 text-[#B8860B]" strokeWidth={2} />
          </span>
        )}
      </div>
      <div className="min-w-0 max-w-[230px]">
        <p className="truncate text-[13px] font-semibold leading-tight text-[#F4F0E6] sm:text-[14px]">
          {b.title}
        </p>
        <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-[#F4F0E6]/60 sm:text-[12px]">
          {b.sub}
        </p>
      </div>
    </div>
  );
}

/* Fanned stack of the hero recognitions - award photo, award plate, ISO certificate */
function Spotlight() {
  return (
    <div className="relative mx-auto aspect-[16/10] w-full max-w-[min(560px,80vw)] [perspective:1200px]">
      {/* ISO certificate - back left */}
      <motion.div
        initial={{ opacity: 0, x: 40, rotate: 0, scale: 0.8 }}
        animate={{ opacity: 1, x: 0, rotate: -9, scale: 1 }}
        transition={{ delay: 0.55, duration: 0.8, ease: EASE }}
        className="absolute left-[2%] top-[4%] w-[30%] overflow-hidden rounded-lg bg-white p-1 shadow-2xl ring-1 ring-black/10"
      >
        <img
          src="/images/recognition/iso-27001-certificate.webp"
          alt="ISO/IEC 27001:2022 certificate"
          className="block h-auto w-full"
          draggable={false}
        />
      </motion.div>

      {/* Award ceremony photo - front centre */}
      <motion.div
        initial={{ opacity: 0, y: 50, rotateX: 25 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ delay: 0.35, duration: 0.9, ease: EASE }}
        className="absolute left-[14%] top-[22%] z-10 w-[72%] overflow-hidden rounded-2xl shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] ring-1 ring-white/15"
      >
        <img
          src="/images/recognition/award-ceremony.webp"
          alt="Budgetree receiving the Excellence in Employee & Customer Engagement Solutions award"
          className="block h-auto w-full"
          draggable={false}
        />
        <div className="bg-[#101814] py-1.5 pl-3 pr-[24%] sm:py-2">
          <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#CDFB47] sm:text-[11px]">
            Award winner
          </p>
          <p className="truncate text-[10px] font-medium leading-tight text-white sm:text-[13px]">
            Outlook Business Spotlight, Indo Global Awards
          </p>
        </div>
      </motion.div>

      {/* Award plate - back right, gently floating */}
      <motion.div
        initial={{ opacity: 0, x: -40, scale: 0.6, rotate: 0 }}
        animate={{ opacity: 1, x: 0, scale: 1, rotate: 8 }}
        transition={{ delay: 0.7, duration: 0.8, ease: EASE }}
        className="absolute right-[0%] top-[0%] z-20 w-[30%]"
      >
        <motion.img
          src="/images/recognition/outlook-award.webp"
          alt="Outlook Business Spotlight award"
          className="block h-auto w-full drop-shadow-[0_20px_30px_rgba(0,0,0,0.6)]"
          draggable={false}
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      {/* FACE seal - bottom right */}
      <motion.div
        initial={{ opacity: 0, scale: 0.4 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.9, type: "spring", stiffness: 220, damping: 16 }}
        className="absolute bottom-[0%] right-[6%] z-20 w-[19%] rounded-full bg-white p-[3px] shadow-xl"
      >
        <img
          src="/images/recognition/face-member.webp"
          alt="Member of FACE"
          className="block h-auto w-full"
          draggable={false}
        />
      </motion.div>
    </div>
  );
}

export function Preloader({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    /* about 2.3s to 100%, then a short hold - long enough to see the awards */
    const t = setInterval(() => {
      setCount((c) => Math.min(100, c + (reduce ? 34 : Math.floor(Math.random() * 3) + 3)));
    }, 90);
    return () => clearInterval(t);
  }, [reduce]);

  useEffect(() => {
    if (count >= 100) {
      const t = setTimeout(onDone, reduce ? 200 : 800);
      return () => clearTimeout(t);
    }
  }, [count, onDone, reduce]);

  return (
    <motion.div
      role="status"
      aria-label="Loading Budgetree"
      className="bt-preloader fixed inset-0 z-[2147483647] flex flex-col overflow-hidden bg-[#0B0F0E] font-display text-[#F4F0E6]"
      exit={{ y: "-100%" }}
      transition={{ duration: 0.7, ease: EASE }}
    >
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full glow-volt" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full glow-mint" />

      {/* Top bar */}
      <div className="relative flex shrink-0 items-center justify-between px-5 pt-5 sm:px-10 sm:pt-8 lg:px-14">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <Logo />
        </motion.div>
        <div className="flex items-center gap-4">
          <span className="hidden text-[11px] font-semibold uppercase tracking-[0.28em] text-[#F4F0E6]/50 md:block">
            Since 2019 · India
          </span>
          <button
            type="button"
            onClick={onDone}
            className="rounded-full border border-white/15 px-4 py-1.5 text-[12px] font-medium text-[#F4F0E6]/80 transition hover:border-[#CDFB47] hover:text-[#CDFB47]"
          >
            Skip
          </button>
        </div>
      </div>

      {/* Middle: wordmark + spotlight */}
      <div className="relative flex min-h-0 flex-1 flex-col justify-center gap-6 px-5 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:px-14">
        <div className="shrink-0">
          <div className="flex overflow-hidden pb-[0.12em]">
            {LETTERS.map((l, i) => (
              <motion.span
                key={i}
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.7, delay: i * 0.05, ease: EASE }}
                className="text-[15vw] font-bold leading-[0.95] tracking-tight sm:text-[13vw] lg:text-[8.5vw] [@media(max-height:520px)]:text-[8vw]"
              >
                {l}
              </motion.span>
            ))}
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: "spring", stiffness: 260, damping: 14 }}
              className="text-[15vw] font-bold leading-[0.95] text-[#CDFB47] sm:text-[13vw] lg:text-[8.5vw] [@media(max-height:520px)]:text-[8vw]"
            >
              .
            </motion.span>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-2 text-lg italic text-[#F4F0E6]/60 sm:text-2xl [@media(max-height:520px)]:text-base"
          >
            growing rewards, beautifully…
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="mt-4 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#CDFB47]/30 bg-[#CDFB47]/10 px-3 py-1 text-[9.5px] font-semibold uppercase tracking-[0.08em] text-[#CDFB47] sm:gap-2 sm:text-[12px] sm:tracking-[0.16em] [@media(max-height:520px)]:hidden"
          >
            <Award className="h-3.5 w-3.5" /> Award-winning · Certified · Recognised
          </motion.p>
        </div>

        <div className="w-full lg:max-w-[46%] [@media(max-height:620px)]:hidden">
          <Spotlight />
        </div>
      </div>

      {/* Bottom: recognition marquee + progress */}
      <div className="relative shrink-0 pb-5 sm:pb-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6, ease: EASE }}
          className="relative mb-5 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)] sm:mb-6"
        >
          <div className="bt-pl-marquee flex w-max gap-3 sm:gap-4">
            {[...BADGES, ...BADGES].map((b, i) => (
              <BadgeChip key={i} b={b} />
            ))}
          </div>
        </motion.div>

        <div className="px-5 sm:px-10 lg:px-14">
          <div className="mb-3 flex items-end justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#F4F0E6]/50">
              Loading experience
            </span>
            <span className="text-5xl font-bold tabular-nums sm:text-6xl lg:text-7xl [@media(max-height:520px)]:text-4xl">
              {count}
              <span className="text-[#CDFB47]">%</span>
            </span>
          </div>
          <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#8CF0B3] to-[#CDFB47] transition-[width] duration-150 ease-out"
              style={{ width: `${count}%` }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* Mounted once in the root layout: shows on every full load of any page. */
export default function SitePreloader() {
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  /* Many internal links are plain <a> tags, which reload the whole page (and
     would replay this loading screen on every click). Route same-site links
     through the Next.js router instead, so the loader only shows on a real
     reload or a fresh visit, and page changes feel instant. */
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || !a.href || a.hasAttribute("download")) return;
      const target = a.getAttribute("target");
      if (target && target !== "_self") return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (/^\/(api|admin)(\/|$)/.test(url.pathname) || /\.[a-z0-9]{2,5}$/i.test(url.pathname)) return;
      if (url.pathname === location.pathname && url.search === location.search && url.hash) return;
      e.preventDefault();
      router.push(url.pathname + url.search + url.hash);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [router]);

  const done = useCallback(() => {
    setLoading(false);
    window.dispatchEvent(new Event("bt:preloaded"));
  }, []);

  useEffect(() => {
    const b = document.body;
    if (loading) {
      b.classList.add("bt-loading");
      b.style.overflow = "hidden";
    } else {
      b.classList.remove("bt-loading");
      b.style.overflow = "";
    }
  }, [loading]);

  return <AnimatePresence>{loading && <Preloader onDone={done} />}</AnimatePresence>;
}
