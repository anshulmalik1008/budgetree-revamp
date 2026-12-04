"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Gift,
  Boxes,
  Truck,
  ClipboardList,
  Database,
  PackageCheck,
  Target,
  Tags,
  BadgeIndianRupee,
  Trophy,
  Menu,
  Receipt,
  Search,
  Sparkles,
  Wallet,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { EASE, Magnetic, cn } from "./ui";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import { MenuPanel, type MenuKey } from "./portfolio/MegaMenu";
import { CATEGORIES, offeringHref } from "@/data/portfolio";

const LINKS: Array<{ label: string; href: string; menu?: MenuKey }> = [
  { label: "Products", href: "/platform", menu: "products" },
  { label: "Solutions", href: "/solutions", menu: "solutions" },
  { label: "Developers", href: "/developers/docs", menu: "developers" },
  { label: "Company", href: "/about", menu: "company" },
];

const SEARCH_TERMS = [
  "Rewards",
  "Loyalty",
  "Payouts",
  "Gift Cards",
  "UPI Cashback",
  "Management Suite",
];

function RotatingSearchText() {
  const [index, setIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % SEARCH_TERMS.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  return (
    <span className="flex min-w-0 flex-1 items-center gap-1.5 overflow-hidden text-left text-xs font-semibold">
      <span className="shrink-0 text-fg/50">Explore</span>
      <span className="relative block h-[18px] min-w-0 flex-1 overflow-hidden text-acc">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={reducedMotion ? "static" : index}
            initial={reducedMotion ? false : { opacity: 0, y: 14, filter: "blur(3px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -14, filter: "blur(3px)" }}
            transition={{ duration: 0.32, ease: "easeInOut" }}
            className="absolute inset-0 block truncate"
          >
            {SEARCH_TERMS[reducedMotion ? 0 : index]}
          </motion.span>
        </AnimatePresence>
      </span>
    </span>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [drop, setDropState] = useState<MenuKey | null>(null);
  // Menus stay open for a second after the pointer leaves, so there is time
  // to move down into the panel; re-entering cancels the close.
  const closeTimer = useRef<number | null>(null);
  const cancelClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };
  const setDrop = (v: MenuKey | null) => {
    cancelClose();
    setDropState(v);
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = window.setTimeout(() => setDropState(null), 1000);
  };
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  // Tara's floating button sits bottom-right; hide it while the full-screen menu is open
  useEffect(() => {
    document.body.classList.toggle("bt-menu-open", open);
    return () => document.body.classList.remove("bt-menu-open");
  }, [open]);
  const { scrollY } = useScroll();

  /* Publish the visible header height as --bt-head (0 when the header slides
     away) so sticky bars below it - product tabs, sidebars - always sit
     right under the header with no gap, on every screen size. */
  const headerRef = useRef<HTMLElement | null>(null);
  const [headH, setHeadH] = useState(0);
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    // getBoundingClientRect is in zoomed pixels; big screens zoom the page
    // (globals.css), so convert back to CSS pixels for the CSS variable.
    const ro = new ResizeObserver(() => {
      const zoom = parseFloat(getComputedStyle(document.documentElement).zoom || "1") || 1;
      setHeadH(Math.round(el.getBoundingClientRect().height / zoom));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  useEffect(() => {
    const root = document.documentElement.style;
    root.setProperty("--bt-head", `${hidden ? 0 : headH}px`);
    if (headH) root.setProperty("--bt-head-full", `${headH}px`);
  }, [hidden, headH]);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 30);
    setHidden(y > prev && y > 260 && !open);
  });

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open ]);

  return (
    <>
      <motion.header
        ref={headerRef}
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: 0.35, ease: EASE }}
        className="fixed inset-x-0 top-0 z-50"
      >
        {/* Announcement bar */}
        {/* CSS-only collapse: framer's height "auto" animation resets the
            scroll position mid-animation, which cancels smooth scrolling */}
        <div
          className={cn(
            "grid bg-volt text-coal transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            scrolled ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100"
          )}
        >
          <div className="min-h-0 overflow-hidden">
          <a
            href="/platform/rewards/reward-store"
            className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-1.5 text-center text-[11px] font-bold uppercase tracking-[0.18em] sm:text-xs"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span className="truncate">
              New · Launch your own reward store at zero setup cost
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
          </a>
          </div>
        </div>

        {/* Nav pill */}
        <div
          className={cn(
            "transition-all duration-300",
            scrolled
              ? "border-b border-line/10 bg-base/90"
              : "border-b border-transparent bg-transparent"
          )}
        >
          <nav className="relative mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-3 sm:px-6 xl:gap-4">
            <a href="/" aria-label="Budgetree home">
              <Logo />
            </a>

            {/* Desktop links */}
            <div className="hidden shrink-0 items-center gap-0.5 xl:flex" onMouseLeave={scheduleClose} onMouseEnter={cancelClose}>
              {LINKS.map((l) => (
                <div key={l.label} className="relative shrink-0" onMouseEnter={() => setDrop(l.menu ?? null)}>
                  <a
                    href={l.href}
                    onClick={(e) => {
                      // items with a menu open/close it on click instead of navigating
                      if (!l.menu) return;
                      e.preventDefault();
                      setDrop(drop === l.menu ? null : l.menu);
                    }}
                    aria-expanded={l.menu ? drop === l.menu : undefined}
                    className={cn(
                      "inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition hover:bg-line/10 hover:text-fg",
                      drop === l.menu && l.menu ? "bg-line/10 text-fg" : "text-fg/75"
                    )}
                  >
                    {l.label}
                    {l.menu && (
                      <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", drop === l.menu && "rotate-180")} />
                    )}
                  </a>
                </div>
              ))}
              <AnimatePresence>
                {drop && (
                  <motion.div
                    key="mega"
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.2, ease: EASE }}
                    className="absolute inset-x-0 top-full flex justify-center pt-2"
                  >
                    <AnimatePresence mode="wait">
                      <motion.div key={drop} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.12 }}>
                        <MenuPanel which={drop} onNavigate={() => setDrop(null)} />
                      </motion.div>
                    </AnimatePresence>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="hidden shrink-0 items-center gap-1.5 xl:flex 2xl:gap-2">
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event("bt-open-search"))}
                aria-label="Search the entire website"
                title="Search website (⌘K / Ctrl+K)"
                className="group flex h-11 w-[158px] shrink-0 items-center gap-1.5 overflow-hidden rounded-full border border-line/20 bg-raise/80 px-3 text-fg/75 shadow-sm transition hover:border-acc/60 hover:bg-line/10 hover:text-fg 2xl:w-[205px] 2xl:gap-2 2xl:px-4"
              >
                <Search className="h-[18px] w-[18px] shrink-0 transition-transform group-hover:scale-110" />
                <RotatingSearchText />
                <span className="hidden rounded-md border border-line/15 px-1.5 py-0.5 text-[10px] font-medium opacity-60 min-[1600px]:inline">⌘K</span>
              </button>
              <ThemeToggle />
              <a
                href="/contact"
                className="rounded-full px-3 py-2 text-sm font-medium text-fg/75 transition hover:text-fg xl:px-4"
              >
                Contact
              </a>
              <Magnetic strength={0.25}>
                <a
                  href="/demo"
                  className="group inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-volt px-4 py-2.5 text-[13px] font-bold text-coal shadow-glow transition hover:bg-paper 2xl:gap-2 2xl:px-5 2xl:text-sm"
                >
                  Book Demo
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Magnetic>
            </div>

            <div className="flex items-center gap-2 xl:hidden">
              <button
                type="button"
                onClick={() => { setOpen(false); window.dispatchEvent(new Event("bt-open-search")); }}
                aria-label="Search the entire website"
                className="grid h-10 w-10 place-items-center rounded-full border border-line/15 text-fg"
              >
                <Search className="h-5 w-5" />
              </button>
              <ThemeToggle />
              <button
                onClick={() => setOpen(!open)}
                aria-label="Toggle menu"
                className="grid h-10 w-10 place-items-center rounded-full border border-line/15 text-fg"
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="noise fixed inset-0 z-40 flex flex-col overflow-y-auto bg-raise px-6 pb-10 pt-28 xl:hidden"
          >
            <div className="pointer-events-none absolute -right-24 top-1/3 h-72 w-72 rounded-full glow-volt" />
            <div className="mt-auto space-y-1">
              <button
                type="button"
                onClick={() => setMobileProductsOpen((v) => !v)}
                aria-expanded={mobileProductsOpen}
                className="flex w-full items-center justify-between border-b border-line/10 py-4 text-left font-display text-3xl font-bold text-fg"
              >
                Products <span className="text-xl text-acc">{mobileProductsOpen ? "−" : "+"}</span>
              </button>
              <AnimatePresence initial={false}>
                {mobileProductsOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-4 py-3">
                      {CATEGORIES.map((c) => (
                        <div key={c.slug}>
                          <a href={`/platform/${c.slug}`} onClick={() => setOpen(false)} className="flex items-center gap-2 px-2 py-1 text-xs font-bold uppercase tracking-widest text-fg/50">
                            <c.icon className="h-3.5 w-3.5 text-acc" /> {c.name}
                          </a>
                          {c.offerings.map((o) => (
                            <a key={o.slug} href={offeringHref(c.slug, o.slug)} onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-xl px-2 py-2.5 text-sm text-fg/85 hover:bg-line/5">
                              <o.icon className="h-4 w-4 text-acc" /> {o.name}
                            </a>
                          ))}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              {[
                { label: "Home", href: "/" },
                { label: "Solutions", href: "/solutions" },
                { label: "Developers", href: "/developers/docs" },
                { label: "About", href: "/about" },
                { label: "Contact", href: "/contact" },
              ].map((l, i) => (
                <motion.a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i, duration: 0.45, ease: EASE }}
                  className="group flex items-center justify-between border-b border-line/10 py-4"
                >
                  <span className="font-display text-3xl font-bold text-fg">{l.label}</span>
                  <ArrowUpRight className="h-6 w-6 text-acc" />
                </motion.a>
              ))}
            </div>
            <motion.a
              href="/demo"
              onClick={() => setOpen(false)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-8 flex items-center justify-center gap-2 rounded-full bg-volt py-4 font-display text-lg font-bold text-coal"
            >
              Book Instant Demo <ArrowRight className="h-5 w-5" />
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
