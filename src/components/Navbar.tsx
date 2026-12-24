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
  Mail,
  MapPin,
  Menu,
  Phone,
  Plus,
  Receipt,
  Search,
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
import { INDUSTRIES_FULL, INDUSTRY_GROUPS } from "@/data/industries";
import { LOYALTY_GROUPS, LOYALTY_PAGES, loyaltyHref } from "@/data/loyaltySolutions";

const LINKS: Array<{ label: string; href: string; menu?: MenuKey }> = [
  { label: "Products", href: "/platform", menu: "products" },
  { label: "Loyalty", href: "/loyalty", menu: "loyalty" },
  { label: "Solutions", href: "/solutions", menu: "solutions" },
  { label: "Services", href: "/supergift", menu: "services" },
  { label: "Developers", href: "/developers/docs", menu: "developers" },
  { label: "Resources", href: "/blog", menu: "resources" },
  { label: "About", href: "/about", menu: "about" },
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
      <span className="shrink-0 text-fg/65">Explore</span>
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

/* Mobile menu accordion - CSS grid-rows collapse (no framer height:auto) */
function MobileSection({ title, open, onToggle, children }: { title: string; open: boolean; onToggle: () => void; children: React.ReactNode }) {
  return (
    <div className="border-b border-line/10">
      <button type="button" onClick={onToggle} aria-expanded={open} className="flex w-full items-center justify-between py-4 text-left font-display text-[1.7rem] font-bold text-fg">
        {title}
        <span className={cn("grid h-8 w-8 place-items-center rounded-full border border-line/15 text-acc transition-transform duration-300", open && "rotate-45")}>
          <Plus className="h-4 w-4" />
        </span>
      </button>
      <div className={cn("grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
        <div className="min-h-0 overflow-hidden">
          <div className="pb-4">{children}</div>
        </div>
      </div>
    </div>
  );
}

function MobileLinks({ links, close }: { links: Array<[string, string]>; close: () => void }) {
  return (
    <div>
      {links.map(([label, href]) => (
        <a key={href} href={href} onClick={close} className="flex items-center justify-between rounded-xl px-2 py-2.5 text-[15px] text-fg/85 hover:bg-line/5">
          {label} <ArrowUpRight className="h-4 w-4 text-fg/60" />
        </a>
      ))}
    </div>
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
  const [mob, setMob] = useState<string | null>(null);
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
        {/* Nav pill */}
        <div className="px-2.5 pt-2.5 sm:px-4 sm:pt-3">
          <nav
            className={cn(
              "relative mx-auto flex max-w-[1380px] items-center justify-between gap-3 rounded-2xl border px-3 py-2.5 transition-all duration-300 sm:px-4 xl:gap-4",
              scrolled || open
                ? "border-line/10 bg-raise/85 shadow-[0_12px_40px_-18px_rgba(0,0,0,0.45)] backdrop-blur-xl"
                : "border-line/[0.07] bg-raise/30 backdrop-blur-md"
            )}
          >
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
            <div className="mt-auto">
              <MobileSection title="Products" open={mob === "products"} onToggle={() => setMob(mob === "products" ? null : "products")}>
                <div className="space-y-4">
                  {CATEGORIES.map((c) => (
                    <div key={c.slug}>
                      <a href={`/platform/${c.slug}`} onClick={() => setOpen(false)} className="flex items-center gap-2 px-2 py-1 text-xs font-bold uppercase tracking-widest text-fg/65">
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
              </MobileSection>
              <MobileSection title="Loyalty" open={mob === "loyalty"} onToggle={() => setMob(mob === "loyalty" ? null : "loyalty")}>
                <div className="space-y-4">
                  {LOYALTY_GROUPS.map((group) => (
                    <div key={group.id}>
                      <a href={loyaltyHref(group.id)} onClick={() => setOpen(false)} className="flex items-center px-2 py-1 text-xs font-bold uppercase tracking-widest text-fg/65">
                        {group.name}
                      </a>
                      {LOYALTY_PAGES.filter((page) => page.group === group.id).map((page) => (
                        <a key={page.slug} href={loyaltyHref(page.slug)} onClick={() => setOpen(false)} className="flex items-center justify-between gap-3 rounded-xl px-2 py-2.5 text-sm text-fg/85 hover:bg-line/5">
                          {page.name}<ArrowUpRight className="h-4 w-4 text-fg/60" />
                        </a>
                      ))}
                    </div>
                  ))}
                  <a href="/loyalty" onClick={() => setOpen(false)} className="flex items-center gap-2 px-2 py-2 text-sm font-semibold text-fg">
                    All loyalty solutions <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </MobileSection>
              <MobileSection title="Solutions" open={mob === "solutions"} onToggle={() => setMob(mob === "solutions" ? null : "solutions")}>
                <div className="space-y-4">
                  {INDUSTRY_GROUPS.map((g) => (
                    <div key={g}>
                      <p className="px-2 py-1 text-xs font-bold uppercase tracking-widest text-fg/65">{g}</p>
                      {INDUSTRIES_FULL.filter((x) => x.group === g).map((x) => (
                        <a key={x.slug} href={`/solutions/${x.slug}`} onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-xl px-2 py-2.5 text-sm text-fg/85 hover:bg-line/5">
                          <x.icon className="h-4 w-4 text-acc" /> {x.name}
                        </a>
                      ))}
                    </div>
                  ))}
                  <a href="/solutions" onClick={() => setOpen(false)} className="flex items-center gap-2 px-2 py-2 text-sm font-semibold text-fg">
                    All industry solutions <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </MobileSection>
              <MobileSection title="Services" open={mob === "services"} onToggle={() => setMob(mob === "services" ? null : "services")}>
                <MobileLinks
                  close={() => setOpen(false)}
                  links={[
                    ["SuperGift Card", "/supergift"],
                    ["Corporate Gifts", "/corporate-gifts"],
                    ["Digital QR", "/digital-qr"],
                    ["Gift Card API", "/gift-card-api"],
                    ["Digital Marketing", "/digital-marketing"],
                    ["Software Services", "/software-services"],
                  ]}
                />
              </MobileSection>
              <MobileSection title="Developers" open={mob === "developers"} onToggle={() => setMob(mob === "developers" ? null : "developers")}>
                <MobileLinks
                  close={() => setOpen(false)}
                  links={[
                    ["Documentation", "/developers/docs"],
                    ["API reference", "/developers/api-reference"],
                    ["Integration guide", "/developers/integration"],
                    ["All APIs & integrations", "/platform/apis"],
                    ["Get sandbox access", "/demo"],
                  ]}
                />
              </MobileSection>
              <MobileSection title="Resources" open={mob === "resources"} onToggle={() => setMob(mob === "resources" ? null : "resources")}>
                <MobileLinks
                  close={() => setOpen(false)}
                  links={[
                    ["Blog", "/blog"],
                    ["Newsroom", "/news-page"],
                  ]}
                />
              </MobileSection>
              <MobileSection title="About" open={mob === "about"} onToggle={() => setMob(mob === "about" ? null : "about")}>
                <MobileLinks
                  close={() => setOpen(false)}
                  links={[
                    ["Our story", "/about#story"],
                    ["Awards & recognition", "/about#awards"],
                    ["Certifications & trust", "/about#trust"],
                    ["Clients & partners", "/about#network"],
                    ["Contact", "/contact"],
                  ]}
                />
                <div className="mt-3 space-y-2 rounded-2xl border border-line/10 bg-base/40 p-4 text-sm">
                  <a href="mailto:sales@budgetree.in" className="flex items-center gap-2.5 text-fg/80"><Mail className="h-4 w-4 text-acc" /> sales@budgetree.in</a>
                  <a href="tel:+919193911100" className="flex items-center gap-2.5 text-fg/80"><Phone className="h-4 w-4 text-acc" /> +91 91939 11100</a>
                  <p className="flex items-center gap-2.5 text-fg/80"><MapPin className="h-4 w-4 text-acc" /> Greater Noida, Uttar Pradesh</p>
                </div>
              </MobileSection>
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
