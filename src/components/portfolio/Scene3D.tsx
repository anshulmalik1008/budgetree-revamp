"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  Award,
  Banknote,
  Camera,
  Car,
  Coins,
  Cog,
  Crown,
  Droplets,
  Flame,
  Gem,
  Globe,
  HardHat,
  Home,
  Image as ImageIcon,
  Landmark,
  Package,
  Percent,
  ScanLine,
  ShoppingBag,
  Tag,
  Truck,
  Wrench,
  BadgeCheck,
  BedDouble,
  BusFront,
  KeyRound,
  MapPin,
  Palmtree,
  Sun,
  Ticket,
  TrainFront,
  Building2,
  CalendarHeart,
  Check,
  Fingerprint,
  Gift,
  IndianRupee,
  Plane,
  Receipt,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Trophy,
  Wifi,
  Zap,
} from "lucide-react";
import { bright } from "../shared";

/* ------------------------------------------------------------------
   Small CSS-3D scenes for the menu preview, one per kind of product.
   Real 3D transforms (perspective + preserve-3d), animated with
   framer-motion. Sized for a ~260x144 box.
------------------------------------------------------------------- */

const P3: CSSProperties = { transformStyle: "preserve-3d" };

/** Shade a hex colour: f < 1 darker, f > 1 lighter */
function shade(color: string, f: number) {
  // accepts "#rrggbb" or "rgb(r,g,b)" so shades can be chained
  let rgb: number[];
  if (color.startsWith("rgb")) rgb = color.match(/\d+/g)!.slice(0, 3).map(Number);
  else {
    const n = parseInt(color.slice(1), 16);
    rgb = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  const c = rgb.map((v) =>
    Math.max(0, Math.min(255, Math.round(f >= 1 ? v + (255 - v) * (f - 1) : v * f)))
  );
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}

/** A solid cuboid. Origin = its centre. */
function Box({
  w,
  h,
  d,
  color,
  style,
  children,
}: {
  w: number;
  h: number;
  d: number;
  color: string;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  const face = (extra: CSSProperties): CSSProperties => ({
    position: "absolute",
    left: "50%",
    top: "50%",
    backfaceVisibility: "hidden",
    ...extra,
  });
  return (
    <div style={{ position: "absolute", left: "50%", top: "50%", width: 0, height: 0, ...P3, ...style }}>
      {/* front */}
      <div style={face({ width: w, height: h, margin: `${-h / 2}px 0 0 ${-w / 2}px`, background: shade(color, 0.86), transform: `translateZ(${d / 2}px)` })}>
        {children}
      </div>
      {/* back */}
      <div style={face({ width: w, height: h, margin: `${-h / 2}px 0 0 ${-w / 2}px`, background: shade(color, 0.7), transform: `rotateY(180deg) translateZ(${d / 2}px)` })} />
      {/* right */}
      <div style={face({ width: d, height: h, margin: `${-h / 2}px 0 0 ${-d / 2}px`, background: shade(color, 0.62), transform: `rotateY(90deg) translateZ(${w / 2}px)` })} />
      {/* left */}
      <div style={face({ width: d, height: h, margin: `${-h / 2}px 0 0 ${-d / 2}px`, background: shade(color, 0.75), transform: `rotateY(-90deg) translateZ(${w / 2}px)` })} />
      {/* top */}
      <div style={face({ width: w, height: d, margin: `${-d / 2}px 0 0 ${-w / 2}px`, background: shade(color, 1.12), transform: `rotateX(90deg) translateZ(${h / 2}px)` })} />
      {/* bottom */}
      <div style={face({ width: w, height: d, margin: `${-d / 2}px 0 0 ${-w / 2}px`, background: shade(color, 0.5), transform: `rotateX(-90deg) translateZ(${h / 2}px)` })} />
    </div>
  );
}

/** Perspective stage with an isometric-ish camera; optional slow orbit */
function Stage({ children, orbit = true, tilt = -24, yaw = -32 }: { children: ReactNode; orbit?: boolean; tilt?: number; yaw?: number }) {
  return (
    <div className="absolute inset-0" style={{ perspective: 700 }}>
      <motion.div
        className="absolute left-1/2 top-[58%] h-0 w-0"
        style={P3}
        initial={{ rotateX: tilt, rotateY: yaw }}
        animate={orbit ? { rotateX: tilt, rotateY: [yaw, yaw + 24, yaw] } : { rotateX: tilt, rotateY: yaw }}
        transition={orbit ? { duration: 9, repeat: Infinity, ease: "easeInOut" } : undefined}
      >
        {children}
      </motion.div>
    </div>
  );
}

/** Flat floor tile under a scene */
function Floor({ size = 190, color }: { size?: number; color: string }) {
  return (
    <div
      style={{
        position: "absolute",
        width: size,
        height: size,
        left: -size / 2,
        top: -size / 2,
        transform: "rotateX(90deg) translateZ(-1px)",
        background: `radial-gradient(circle, ${color}55 0%, ${color}18 45%, transparent 70%)`,
        borderRadius: "50%",
      }}
    />
  );
}

/* A spinning coin (front/back discs + edge illusion) */
function Coin({ color = "#FFC24B", size = 34, delay = 0, style }: { color?: string; size?: number; delay?: number; style?: CSSProperties }) {
  return (
    <motion.div
      style={{ position: "absolute", width: size, height: size, ...P3, ...style }}
      animate={{ rotateY: 360 }}
      transition={{ duration: 2.4, repeat: Infinity, ease: "linear", delay }}
    >
      {[0, 1, 2, 3].map((k) => (
        <div
          key={k}
          className="absolute inset-0 grid place-items-center rounded-full"
          style={{
            background: k === 0 || k === 3 ? `radial-gradient(circle at 35% 30%, ${shade(color, 1.35)}, ${color} 55%, ${shade(color, 0.72)})` : shade(color, 0.6),
            transform: `translateZ(${(k - 1.5) * 1.6}px)`,
            border: `2px solid ${shade(color, 0.7)}`,
          }}
        >
          {(k === 0 || k === 3) && <IndianRupee className="h-1/2 w-1/2" style={{ color: shade(color, 0.45) }} strokeWidth={2.6} />}
        </div>
      ))}
    </motion.div>
  );
}

/* ======================= SCENES ======================= */

/** UPI / payouts: phone -> bank with coins flying on an arc */
function SceneTransfer({ c, to = "bank" }: { c: string; to?: "bank" | "people" }) {
  return (
    <div className="absolute inset-0" style={{ perspective: 600 }}>
      <motion.div
        className="absolute left-6 top-6 h-[96px] w-[54px] rounded-[12px] border-[3px] border-[#0B0F0E] bg-white shadow-xl"
        style={{ transform: "rotateY(24deg) rotateX(8deg)", ...P3 }}
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <div className="mx-auto mt-1.5 h-1 w-4 rounded-full bg-[#0B0F0E]/30" />
        <div className="mx-1.5 mt-2 grid h-8 place-items-center rounded-md" style={{ background: c }}>
          <Zap className="h-4 w-4 text-[#0B0F0E]" />
        </div>
        <div className="mx-1.5 mt-1.5 h-2 rounded bg-black/10" />
        <div className="mx-1.5 mt-1 h-2 w-2/3 rounded bg-black/10" />
      </motion.div>
      <motion.div
        className="absolute right-6 top-8 grid h-[78px] w-[74px] place-items-center rounded-xl bg-white shadow-xl"
        style={{ transform: "rotateY(-24deg) rotateX(8deg)" }}
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 3, repeat: Infinity, delay: 0.6 }}
      >
        {to === "bank" ? <Building2 className="h-8 w-8 text-[#0B0F0E]/70" /> : <Smartphone className="h-8 w-8 text-[#0B0F0E]/70" />}
        <motion.span
          className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-[#22c55e] text-white shadow"
          animate={{ scale: [0, 1.15, 1, 1, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, times: [0.55, 0.65, 0.7, 0.95, 1] }}
        >
          <Check className="h-3.5 w-3.5" strokeWidth={3} />
        </motion.span>
      </motion.div>
      {[0, 1, 2].map((k) => (
        <motion.div
          key={k}
          className="absolute"
          style={{ left: 70, top: 46 }}
          animate={{ x: [0, 55, 112], y: [0, -38, 4], scale: [0.6, 1, 0.6], opacity: [0, 1, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, delay: k * 0.8, ease: "easeInOut" }}
        >
          <Coin size={22} />
        </motion.div>
      ))}
    </div>
  );
}

/** QR: tilted 3D QR slab with a scanning beam and a coin popping out */
function SceneQr({ c }: { c: string }) {
  const cells = Array.from({ length: 49 }, (_, i) => {
    const r = Math.floor(i / 7), q = i % 7;
    const f = (r < 2 && q < 2) || (r < 2 && q > 4) || (r > 4 && q < 2);
    return f || (i * 7 + 3) % 5 < 2;
  });
  return (
    <div className="absolute inset-0" style={{ perspective: 600 }}>
      <motion.div
        className="absolute left-1/2 top-1/2 h-[92px] w-[92px] -ml-[46px] -mt-[52px] rounded-xl bg-white p-2 shadow-2xl"
        style={P3}
        animate={{ rotateX: [38, 30, 38], rotateZ: [-14, -8, -14] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="grid h-full grid-cols-7 gap-[2px]">
          {cells.map((on, i) => (
            <span key={i} className={on ? "rounded-[1px] bg-[#0B0F0E]" : ""} />
          ))}
        </div>
        <motion.span
          className="absolute inset-x-1 h-[3px] rounded-full"
          style={{ background: c, boxShadow: `0 0 14px ${c}` }}
          animate={{ top: ["10%", "88%", "10%"] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute inset-0 rounded-xl" style={{ transform: "translateZ(-8px)", background: shade(c, 0.6) }} />
      </motion.div>
      <motion.div
        className="absolute left-1/2 top-1/2"
        style={{ marginLeft: 24, marginTop: -40 }}
        animate={{ y: [10, -22, -22], opacity: [0, 1, 0], scale: [0.5, 1, 1] }}
        transition={{ duration: 2.2, repeat: Infinity, times: [0, 0.5, 1] }}
      >
        <Coin size={28} />
      </motion.div>
    </div>
  );
}

/** Rotating premium card */
function SceneCard({ c, label = "REWARD+", chip = true }: { c: string; label?: string; chip?: boolean }) {
  return (
    <div className="absolute inset-0 grid place-items-center" style={{ perspective: 700 }}>
      <motion.div
        className="relative h-[86px] w-[136px]"
        style={P3}
        animate={{ rotateY: [-28, 28, -28], rotateX: [14, 6, 14] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <div
          className="absolute inset-0 overflow-hidden rounded-xl p-2.5 shadow-2xl"
          style={{ background: `linear-gradient(135deg, #0B0F0E 0%, ${shade(c, 0.35)} 60%, ${shade(c, 0.6)} 100%)`, transform: "translateZ(3px)" }}
        >
          <motion.div
            className="absolute -inset-10 opacity-40"
            style={{ background: "linear-gradient(110deg, transparent 40%, rgba(255,255,255,.55) 50%, transparent 60%)" }}
            animate={{ x: ["-60%", "60%"] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="relative flex items-center justify-between">
            <span className="text-[9px] font-bold tracking-[0.2em] text-white/80">{label}</span>
            <Wifi className="h-3 w-3 rotate-90 text-white/70" />
          </div>
          {chip && <div className="relative mt-2.5 h-4 w-6 rounded-[3px]" style={{ background: "linear-gradient(135deg,#f6d98a,#c99a2e)" }} />}
          <div className="relative mt-2 text-[9px] tracking-[0.2em] text-white/70">•••• 4417</div>
          <span className="absolute bottom-2 right-2.5 h-4 w-4 rounded-full" style={{ background: c }} />
        </div>
        <div className="absolute inset-0 rounded-xl" style={{ background: shade(c, 0.3), transform: "translateZ(-3px)" }} />
      </motion.div>
    </div>
  );
}

/** Gift box with lid lifting and sparkles / gift cards rising */
function SceneGift({ c, cards = false }: { c: string; cards?: boolean }) {
  return (
    <Stage orbit tilt={-22} yaw={-38}>
      <Floor color={c} />
      <Box w={64} h={46} d={64} color={c} style={{ transform: "translate3d(0,-23px,0)" }} />
      {/* ribbon */}
      <Box w={10} h={47} d={65} color="#ffffff" style={{ transform: "translate3d(0,-23px,0)" }} />
      <motion.div style={{ position: "absolute", ...P3 }} animate={{ y: [-50, -74, -50], rotateZ: [0, -8, 0] }} transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}>
        <Box w={72} h={12} d={72} color={shade(c, 1.1)} />
        <Box w={12} h={13} d={73} color="#ffffff" />
      </motion.div>
      {(cards ? [0, 1, 2] : [0, 1, 2, 3]).map((k) => (
        <motion.div
          key={k}
          style={{ position: "absolute", left: -10 + k * 8, top: -60 }}
          animate={{ y: [0, -40 - k * 6], opacity: [0, 1, 0], rotateY: [0, 180] }}
          transition={{ duration: 2.6, repeat: Infinity, delay: k * 0.45 }}
        >
          {cards ? (
            <div className="h-5 w-8 rounded-[3px] shadow" style={{ background: ["#ff9900", "#2874f0", "#e1306c"][k] }} />
          ) : (
            <Sparkles className="h-4 w-4" style={{ color: "#FFC24B" }} />
          )}
        </motion.div>
      ))}
    </Stage>
  );
}

/** Tiered pillars rising with a coin on the tallest - loyalty / tiers / targets */
function SceneTiers({ c, icon = "star" }: { c: string; icon?: "star" | "trophy" }) {
  const bars = [
    { x: -54, h: 30 },
    { x: -18, h: 48 },
    { x: 18, h: 66 },
    { x: 54, h: 88 },
  ];
  return (
    <Stage tilt={-20} yaw={-30}>
      <Floor color={c} size={220} />
      {bars.map((b, i) => (
        <motion.div
          key={i}
          style={{ position: "absolute", ...P3 }}
          initial={{ scaleY: 0.2 }}
          animate={{ scaleY: [0.35, 1, 1, 0.35] }}
          transition={{ duration: 4, repeat: Infinity, delay: i * 0.18, times: [0, 0.35, 0.8, 1] }}
        >
          <Box w={26} h={b.h} d={26} color={shade(c, 0.8 + i * 0.1)} style={{ transform: `translate3d(${b.x}px,${-b.h / 2}px,0)` }} />
        </motion.div>
      ))}
      <motion.div style={{ position: "absolute", left: 40, top: -128 }} animate={{ y: [0, -8, 0] }} transition={{ duration: 2, repeat: Infinity }}>
        <span className="grid h-7 w-7 place-items-center rounded-full bg-white shadow-lg">
          {icon === "trophy" ? <Trophy className="h-4 w-4 text-[#d99a1e]" /> : <Star className="h-4 w-4 fill-[#FFC24B] text-[#d99a1e]" />}
        </span>
      </motion.div>
    </Stage>
  );
}

/** Hub & spokes: brand -> distributors -> retailers (network loyalty / APIs) */
function SceneNetwork({ c, center = <Zap className="h-5 w-5" /> }: { c: string; center?: ReactNode }) {
  const nodes = Array.from({ length: 6 }, (_, i) => (i / 6) * Math.PI * 2);
  return (
    <div className="absolute inset-0" style={{ perspective: 600 }}>
      <motion.div
        className="absolute left-1/2 top-1/2 h-0 w-0"
        style={{ ...P3, transform: "rotateX(58deg)" }}
        animate={{ rotateZ: 360 }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
      >
        <div className="absolute -left-[78px] -top-[78px] h-[156px] w-[156px] rounded-full border border-dashed" style={{ borderColor: shade(c, 0.7) }} />
        {nodes.map((a, i) => (
          <div key={i}>
            <div
              className="absolute h-[2px] origin-left"
              style={{ width: 78, left: 0, top: 0, background: `linear-gradient(90deg, ${c}, transparent)`, transform: `rotate(${(a * 180) / Math.PI}deg)` }}
            />
            <motion.div
              className="absolute h-2 w-2 rounded-full"
              style={{ background: c, left: -4, top: -4 }}
              animate={{ x: [0, Math.cos(a) * 78], y: [0, Math.sin(a) * 78], opacity: [1, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.3 }}
            />
            <div
              className="absolute h-5 w-5 rounded-md bg-white shadow"
              style={{ left: Math.cos(a) * 78 - 10, top: Math.sin(a) * 78 - 10, borderTop: `3px solid ${c}` }}
            />
          </div>
        ))}
      </motion.div>
      <div className="absolute left-1/2 top-1/2 -ml-6 -mt-7 grid h-12 w-12 place-items-center rounded-2xl bg-[#0B0F0E] text-white shadow-2xl" style={{ color: c }}>
        {center}
      </div>
    </div>
  );
}

/** Warehouse / inventory / orders: boxes riding a conveyor */
function SceneBoxes({ c }: { c: string }) {
  return (
    <Stage tilt={-24} yaw={-40} orbit={false}>
      <Floor color={c} size={230} />
      {/* conveyor */}
      <Box w={200} h={8} d={40} color="#2b3530" style={{ transform: "translate3d(0,-4px,0)" }} />
      {[0, 1, 2].map((k) => (
        <motion.div
          key={k}
          style={{ position: "absolute", ...P3 }}
          animate={{ x: [-100, 100] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "linear", delay: k * 1.5 }}
        >
          <Box w={30} h={26} d={30} color={k === 1 ? shade(c, 0.9) : "#d7b98a"} style={{ transform: "translate3d(0,-21px,0)" }} />
        </motion.div>
      ))}
      {/* racks */}
      {[-60, 0, 60].map((x, i) => (
        <Box key={i} w={36} h={50 + (i % 2) * 14} d={22} color={shade(c, 0.7)} style={{ transform: `translate3d(${x}px,${-(50 + (i % 2) * 14) / 2}px,-52px)` }} />
      ))}
    </Stage>
  );
}

/** Code blocks stacking - APIs / custom software */
function SceneCode({ c }: { c: string }) {
  const lines = ["POST /v1/orders", '{ "amount": 1000 }', "200 OK · 142 ms"];
  return (
    <div className="absolute inset-0 grid place-items-center" style={{ perspective: 700 }}>
      <motion.div style={P3} animate={{ rotateY: [-24, -10, -24], rotateX: [18, 12, 18] }} transition={{ duration: 6, repeat: Infinity }}>
        {[2, 1, 0].map((k) => (
          <motion.div
            key={k}
            className="absolute -left-[78px] -top-[40px] h-[80px] w-[156px] rounded-lg border border-white/10 bg-[#0C1512] p-2 font-mono text-[9px] leading-[14px] shadow-2xl"
            style={{ transform: `translateZ(${-k * 22}px) translate(${k * 10}px, ${-k * 10}px)`, opacity: 1 - k * 0.25 }}
          >
            <div className="mb-1 flex gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f57]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#febc2e]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]" />
            </div>
            {k === 0 &&
              lines.map((l, i) => (
                <motion.p
                  key={l}
                  style={{ color: i === 2 ? c : "rgba(255,255,255,.8)" }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 1, 1, 0] }}
                  transition={{ duration: 3.6, repeat: Infinity, delay: i * 0.5, times: [0, 0.15, 0.85, 1] }}
                >
                  {l}
                </motion.p>
              ))}
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

/** 3D phone with app tiles popping in - apps / bills / recharge */
function ScenePhone({ c, tiles = [Receipt, Smartphone, Zap, Plane, Gift, IndianRupee] }: { c: string; tiles?: typeof Receipt[] }) {
  return (
    <div className="absolute inset-0 grid place-items-center" style={{ perspective: 700 }}>
      <motion.div
        className="relative h-[124px] w-[66px]"
        style={P3}
        animate={{ rotateY: [-30, 20, -30], rotateX: [12, 6, 12] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="absolute inset-0 rounded-[14px] border-[3px] border-[#0B0F0E] bg-white p-1.5 shadow-2xl" style={{ transform: "translateZ(4px)" }}>
          <div className="mx-auto h-1 w-5 rounded-full bg-black/20" />
          <div className="mt-1.5 rounded-md p-1 text-[7px] font-bold text-[#0B0F0E]" style={{ background: c }}>
            ₹ 24,890
          </div>
          <div className="mt-1.5 grid grid-cols-3 gap-1">
            {tiles.map((I, i) => (
              <motion.span
                key={i}
                className="grid aspect-square place-items-center rounded-[4px] bg-black/5"
                animate={{ scale: [0.4, 1, 1, 0.4], opacity: [0, 1, 1, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: i * 0.18, times: [0, 0.2, 0.85, 1] }}
              >
                <I className="h-2.5 w-2.5 text-[#0B0F0E]/70" />
              </motion.span>
            ))}
          </div>
        </div>
        <div className="absolute inset-0 rounded-[14px] bg-[#0B0F0E]" style={{ transform: "translateZ(-4px)" }} />
      </motion.div>
    </div>
  );
}

/** Plane flying over a curved globe arc */
function ScenePlane({ c }: { c: string }) {
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ perspective: 600 }}>
      <div
        className="absolute left-1/2 top-[70%] h-[260px] w-[260px] -translate-x-1/2 rounded-full"
        style={{ background: `radial-gradient(circle at 40% 30%, ${shade(c, 1.2)}, ${shade(c, 0.6)})`, transform: "rotateX(60deg)" }}
      />
      <svg className="absolute inset-0" viewBox="0 0 260 144">
        <motion.path
          d="M30 110 Q130 0 230 100"
          fill="none"
          stroke="#0B0F0E"
          strokeOpacity={0.35}
          strokeDasharray="4 5"
          strokeWidth={2}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: [0, 1] }}
          transition={{ duration: 2.8, repeat: Infinity }}
        />
      </svg>
      <motion.div
        className="absolute left-0 top-0"
        animate={{ x: [30, 55, 80, 105, 130, 155, 180, 205, 230], y: [110, 86, 68, 57, 52, 55, 63, 78, 100], rotate: [-3, 5, 15, 28, 42, 57, 70, 81, 90] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="grid h-8 w-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white shadow-lg">
          <Plane className="h-4 w-4 -rotate-45 text-[#0B0F0E]" />
        </span>
      </motion.div>
      {[["DEL", 18, 112], ["BOM", 214, 104]].map(([t, x, y]) => (
        <span key={t as string} className="absolute rounded-md bg-white px-1.5 py-0.5 text-[9px] font-bold text-[#0B0F0E] shadow" style={{ left: x as number, top: (y as number) + 6 }}>
          {t}
        </span>
      ))}
    </div>
  );
}

/** Gold bars + spinning coins */
function SceneGold() {
  const gold = "#F5B82E";
  return (
    <>
      <Stage tilt={-22} yaw={-34} orbit>
        <Floor color={gold} />
        <Box w={60} h={18} d={30} color={gold} style={{ transform: "translate3d(-18px,-9px,0)" }} />
        <Box w={60} h={18} d={30} color={shade(gold, 0.92)} style={{ transform: "translate3d(24px,-9px,10px)" }} />
        <Box w={60} h={18} d={30} color={shade(gold, 1.05)} style={{ transform: "translate3d(4px,-27px,4px)" }} />
        <Box w={50} h={14} d={24} color="#cfd6dc" style={{ transform: "translate3d(-40px,-7px,-46px)" }} />
      </Stage>
      <motion.div className="absolute right-8 top-5" animate={{ y: [0, -6, 0] }} transition={{ duration: 2.4, repeat: Infinity }}>
        <Coin size={30} />
      </motion.div>
      <motion.div className="absolute left-8 top-8" animate={{ y: [0, -5, 0] }} transition={{ duration: 2.8, repeat: Infinity }}>
        <Coin size={22} color="#cfd6dc" delay={0.5} />
      </motion.div>
    </>
  );
}

/** Fingerprint / shield scan - verification */
function SceneVerify({ c }: { c: string }) {
  return (
    <div className="absolute inset-0 grid place-items-center" style={{ perspective: 600 }}>
      <motion.div
        className="relative grid h-[96px] w-[84px] place-items-center rounded-2xl bg-white shadow-2xl"
        style={P3}
        animate={{ rotateY: [-20, 20, -20], rotateX: [10, 4, 10] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <Fingerprint className="h-12 w-12 text-[#0B0F0E]/70" strokeWidth={1.4} />
        <motion.span
          className="absolute inset-x-2 h-[3px] rounded-full"
          style={{ background: c, boxShadow: `0 0 12px ${c}` }}
          animate={{ top: ["12%", "86%", "12%"] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute inset-0 rounded-2xl" style={{ background: shade(c, 0.55), transform: "translateZ(-8px)" }} />
      </motion.div>
      {["Aadhaar", "PAN", "GST", "Bank"].map((t, i) => (
        <motion.span
          key={t}
          className="absolute flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[9px] font-bold text-[#0B0F0E] shadow"
          style={{ left: i % 2 ? undefined : 14, right: i % 2 ? 14 : undefined, top: 22 + Math.floor(i / 2) * 58 }}
          animate={{ opacity: [0, 1, 1, 0], x: [i % 2 ? 10 : -10, 0, 0, 0] }}
          transition={{ duration: 4, repeat: Infinity, delay: i * 0.5, times: [0, 0.15, 0.85, 1] }}
        >
          <BadgeCheck className="h-3 w-3 text-[#22c55e]" /> {t}
        </motion.span>
      ))}
    </div>
  );
}

/** Map with route & pins - field sales */
function SceneRoute({ c }: { c: string }) {
  const pins = [
    [40, 92],
    [96, 52],
    [150, 84],
    [210, 40],
  ];
  return (
    <div className="absolute inset-0" style={{ perspective: 600 }}>
      <div className="absolute inset-3 rounded-xl" style={{ transform: "rotateX(48deg)", background: `repeating-linear-gradient(0deg, ${c}22 0 1px, transparent 1px 18px), repeating-linear-gradient(90deg, ${c}22 0 1px, transparent 1px 18px), ${shade(c, 1.15)}` }} />
      <svg className="absolute inset-0" viewBox="0 0 260 144">
        <motion.path
          d="M40 92 L96 52 L150 84 L210 40"
          fill="none"
          stroke="#0B0F0E"
          strokeWidth={2.5}
          strokeDasharray="5 5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: [0, 1, 1] }}
          transition={{ duration: 3.2, repeat: Infinity, times: [0, 0.7, 1] }}
        />
      </svg>
      {pins.map(([x, y], i) => (
        <motion.span
          key={i}
          className="absolute -ml-2.5 -mt-6 grid h-6 w-5 place-items-center"
          style={{ left: x, top: y }}
          animate={{ y: [-8, 0, 0], opacity: [0, 1, 1] }}
          transition={{ duration: 3.2, repeat: Infinity, delay: i * 0.55, times: [0, 0.12, 1] }}
        >
          <span className="h-5 w-5 rounded-full rounded-bl-none border-2 border-white shadow-md" style={{ background: i === 3 ? "#22c55e" : "#0B0F0E", transform: "rotate(-45deg)" }} />
        </motion.span>
      ))}
    </div>
  );
}

/** 3D bar chart / dashboard - CRM, ERP, PIM, pricing */
function SceneChart({ c }: { c: string }) {
  const hs = [28, 46, 36, 62, 80];
  return (
    <Stage tilt={-18} yaw={-28}>
      <Floor color={c} size={220} />
      <Box w={170} h={4} d={70} color="#e9ece8" style={{ transform: "translate3d(0,-2px,0)" }} />
      {hs.map((h, i) => (
        <motion.div
          key={i}
          style={{ position: "absolute", ...P3 }}
          animate={{ scaleY: [0.3, 1, 1, 0.3] }}
          transition={{ duration: 4, repeat: Infinity, delay: i * 0.12, times: [0, 0.3, 0.85, 1] }}
        >
          <Box w={20} h={h} d={20} color={i === 4 ? c : shade(c, 0.7 + i * 0.06)} style={{ transform: `translate3d(${-64 + i * 32}px,${-h / 2 - 4}px,0)` }} />
        </motion.div>
      ))}
    </Stage>
  );
}

/** Calendar with a celebration - HRMS */
function SceneCelebrate({ c }: { c: string }) {
  return (
    <div className="absolute inset-0 grid place-items-center" style={{ perspective: 700 }}>
      <motion.div
        className="relative h-[92px] w-[88px] overflow-hidden rounded-xl bg-white shadow-2xl"
        style={P3}
        animate={{ rotateY: [-24, 16, -24], rotateX: [12, 6, 12] }}
        transition={{ duration: 6, repeat: Infinity }}
      >
        <div className="h-6" style={{ background: c }} />
        <div className="grid h-[66px] place-items-center">
          <CalendarHeart className="h-9 w-9 text-[#e1306c]" />
        </div>
      </motion.div>
      {Array.from({ length: 10 }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute h-2 w-1 rounded-sm"
          style={{ background: ["#CDFB47", "#C9B8FF", "#FFC24B", "#9FD8FF", "#8CF0B3"][i % 5], left: "50%", top: "40%" }}
          animate={{ x: [0, Math.cos(i) * 90], y: [0, Math.sin(i) * 50 - 20, 60], rotate: [0, 360], opacity: [1, 1, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.08 }}
        />
      ))}
    </div>
  );
}

/** Podium with trophy / bike for bumper rewards */
function ScenePodium({ c }: { c: string }) {
  return (
    <>
      <Stage tilt={-20} yaw={-30}>
        <Floor color={c} size={220} />
        <Box w={46} h={30} d={40} color={shade(c, 0.85)} style={{ transform: "translate3d(-48px,-15px,0)" }} />
        <Box w={46} h={52} d={40} color={c} style={{ transform: "translate3d(0,-26px,0)" }} />
        <Box w={46} h={20} d={40} color={shade(c, 0.75)} style={{ transform: "translate3d(48px,-10px,0)" }} />
      </Stage>
      <motion.div className="absolute left-1/2 top-3 -ml-5" animate={{ y: [0, -6, 0], rotate: [-6, 6, -6] }} transition={{ duration: 2.4, repeat: Infinity }}>
        <span className="grid h-10 w-10 place-items-center rounded-full bg-white shadow-xl">
          <Trophy className="h-5 w-5 text-[#d99a1e]" />
        </span>
      </motion.div>
    </>
  );
}

/** Shield with lock - payment gateway / security-ish */
function SceneShield({ c }: { c: string }) {
  return (
    <div className="absolute inset-0 grid place-items-center" style={{ perspective: 600 }}>
      {[0, 1, 2].map((k) => (
        <motion.span
          key={k}
          className="absolute rounded-full border-2"
          style={{ borderColor: c, width: 60, height: 60 }}
          animate={{ scale: [1, 2.4], opacity: [0.6, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, delay: k * 0.8 }}
        />
      ))}
      <motion.div style={P3} animate={{ rotateY: [-35, 35, -35], rotateX: [10, 0, 10] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
        <span className="grid h-16 w-16 place-items-center rounded-2xl bg-white shadow-2xl">
          <ShieldCheck className="h-9 w-9" style={{ color: shade(c, 0.6) }} />
        </span>
      </motion.div>
    </div>
  );
}

/* ======================= MAPPING ======================= */


/* ---------- Travel: bus, train, hotel, holiday, experiences ---------- */

/** A coach rolling along a road, seat booked */
function SceneBus({ c }: { c: string }) {
  const windows = (
    <div className="absolute inset-x-[6px] top-[5px] flex gap-[4px]">
      {[0, 1, 2, 3, 4, 5].map((k) => (
        <span key={k} className="h-[13px] flex-1 rounded-[2px] bg-[#cfe9ff]/90" />
      ))}
    </div>
  );
  return (
    <>
      <Stage tilt={-20} yaw={-28} orbit={false}>
        <Floor color={c} size={240} />
        {/* road */}
        <div style={{ position: "absolute", width: 260, height: 54, left: -130, top: -27, transform: "rotateX(90deg)", background: "#2b3530", borderRadius: 6 }}>
          <div className="absolute inset-x-2 top-1/2 h-[2px] -translate-y-1/2" style={{ background: "repeating-linear-gradient(90deg,#f4f0e6 0 12px,transparent 12px 22px)" }} />
        </div>
        <motion.div style={{ position: "absolute", ...P3 }} animate={{ x: [-70, 60] }} transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut", repeatType: "reverse" }}>
          <Box w={112} h={36} d={34} color={c} style={{ transform: "translate3d(0,-31px,0)" }}>
            {windows}
            <span className="absolute bottom-[4px] left-[6px] h-[3px] w-[30px] rounded bg-white/70" />
          </Box>
          {[-36, 36].map((x) => (
            <Box key={x} w={14} h={14} d={36} color="#1a1f1d" style={{ transform: `translate3d(${x}px,-7px,0)` }} />
          ))}
        </motion.div>
      </Stage>
      <motion.div className="absolute left-3 top-3" initial={{ opacity: 0, y: -6 }} animate={{ opacity: [0, 1, 1, 0], y: [-6, 0, 0, -6] }} transition={{ duration: 3.6, repeat: Infinity, times: [0, 0.15, 0.85, 1] }}>
        <span className="flex items-center gap-1.5 rounded-lg bg-white px-2 py-1 text-[10px] font-bold text-[#0B0F0E] shadow-lg">
          <BusFront className="h-3.5 w-3.5" /> Seat 14A booked
        </span>
      </motion.div>
    </>
  );
}

/** Three coaches on a track, PNR confirmed */
function SceneTrain({ c }: { c: string }) {
  return (
    <>
      <Stage tilt={-20} yaw={-34} orbit={false}>
        <Floor color={c} size={250} />
        {/* track with sleepers */}
        <div style={{ position: "absolute", width: 270, height: 40, left: -135, top: -20, transform: "rotateX(90deg)", background: "repeating-linear-gradient(90deg,#6b5a48 0 6px,transparent 6px 16px)" }}>
          <span className="absolute inset-x-0 top-[9px] h-[3px] bg-[#9aa3a0]" />
          <span className="absolute inset-x-0 bottom-[9px] h-[3px] bg-[#9aa3a0]" />
        </div>
        <motion.div style={{ position: "absolute", ...P3 }} animate={{ x: [-90, 90] }} transition={{ duration: 4.2, repeat: Infinity, ease: "linear" }}>
          {[0, 1, 2].map((k) => (
            <Box key={k} w={58} h={30} d={28} color={k === 0 ? shade(c, 0.8) : c} style={{ transform: `translate3d(${-k * 62}px,-19px,0)` }}>
              <div className="absolute inset-x-[5px] top-[6px] flex gap-[3px]">
                {[0, 1, 2, 3].map((w) => (
                  <span key={w} className="h-[9px] flex-1 rounded-[2px] bg-[#cfe9ff]/90" />
                ))}
              </div>
              <span className="absolute inset-x-0 bottom-[6px] h-[3px] bg-white/60" />
            </Box>
          ))}
        </motion.div>
      </Stage>
      <motion.div className="absolute left-3 top-3" animate={{ scale: [0.9, 1, 1, 0.9], opacity: [0, 1, 1, 0] }} transition={{ duration: 4.2, repeat: Infinity, times: [0, 0.12, 0.88, 1] }}>
        <span className="flex items-center gap-1.5 rounded-lg bg-white px-2 py-1 text-[10px] font-bold text-[#0B0F0E] shadow-lg">
          <TrainFront className="h-3.5 w-3.5" /> PNR confirmed
          <Check className="h-3 w-3 text-[#16a34a]" />
        </span>
      </motion.div>
    </>
  );
}

/** Hotel tower with rooms lighting up, a key card floating in */
function SceneHotel({ c }: { c: string }) {
  return (
    <>
      <Stage tilt={-18} yaw={-30}>
        <Floor color={c} size={220} />
        <Box w={70} h={104} d={52} color={c} style={{ transform: "translate3d(0,-52px,0)" }}>
          <div className="absolute inset-[7px] grid grid-cols-3 gap-[5px]">
            {Array.from({ length: 15 }).map((_, k) => (
              <motion.span
                key={k}
                className="rounded-[2px]"
                animate={{ background: ["rgba(15,25,22,0.55)", "#FFE08A", "#FFE08A", "rgba(15,25,22,0.55)"] }}
                transition={{ duration: 3.2, repeat: Infinity, delay: ((k * 7) % 15) * 0.18, times: [0, 0.15, 0.7, 1] }}
              />
            ))}
          </div>
        </Box>
        <Box w={46} h={40} d={40} color={shade(c, 0.78)} style={{ transform: "translate3d(62px,-20px,6px)" }} />
        <Box w={30} h={6} d={20} color="#f4f0e6" style={{ transform: "translate3d(0,-3px,34px)" }} />
      </Stage>
      <motion.div className="absolute bottom-4 right-4" animate={{ y: [0, -6, 0], rotate: [-8, 4, -8] }} transition={{ duration: 3, repeat: Infinity }}>
        <span className="flex h-9 w-14 flex-col justify-between rounded-md bg-white p-1 shadow-xl">
          <KeyRound className="h-3.5 w-3.5 text-[#0B0F0E]" />
          <span className="text-[8px] font-bold leading-none text-[#0B0F0E]">ROOM 507</span>
        </span>
      </motion.div>
      <span className="absolute left-3 top-3 flex items-center gap-1 rounded-lg bg-white px-2 py-1 text-[10px] font-bold text-[#0B0F0E] shadow-lg">
        <BedDouble className="h-3.5 w-3.5" /> 2 nights
      </span>
    </>
  );
}

/** Suitcase, sun and a palm - a ready holiday package */
function SceneHoliday({ c }: { c: string }) {
  return (
    <>
      <motion.div className="absolute right-6 top-11 grid h-11 w-11 place-items-center rounded-full" style={{ background: "radial-gradient(circle,#FFE08A,#FFC24B)" }} animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 3, repeat: Infinity }}>
        <Sun className="h-6 w-6 text-[#b45309]" />
      </motion.div>
      <Stage tilt={-18} yaw={-26}>
        <Floor color={c} size={220} />
        {/* suitcase */}
        <Box w={64} h={78} d={30} color={c} style={{ transform: "translate3d(-14px,-39px,0)" }}>
          <span className="absolute inset-x-[10px] top-[18px] h-[3px] rounded bg-white/60" />
          <span className="absolute inset-x-[10px] bottom-[18px] h-[3px] rounded bg-white/60" />
        </Box>
        <Box w={26} h={8} d={8} color="#2b3530" style={{ transform: "translate3d(-14px,-83px,0)" }} />
        <Box w={30} h={30} d={22} color={shade(c, 0.72)} style={{ transform: "translate3d(42px,-15px,10px)" }} />
      </Stage>
      <motion.div className="absolute left-5 top-5" animate={{ rotate: [-4, 4, -4] }} transition={{ duration: 3.4, repeat: Infinity }} style={{ transformOrigin: "bottom center" }}>
        <span className="grid h-10 w-10 place-items-center rounded-full bg-white shadow-xl">
          <Palmtree className="h-5 w-5 text-[#15803d]" />
        </span>
      </motion.div>
      <span className="absolute bottom-3 right-3 rounded-lg bg-white px-2 py-1 text-[10px] font-bold text-[#0B0F0E] shadow-lg">4N / 5D · Goa</span>
    </>
  );
}

/** Two tickets fanning out, a booked pin */
function SceneExperience({ c }: { c: string }) {
  const ticket = (label: string, tint: string) => (
    <div className="relative flex h-[62px] w-[132px] overflow-hidden rounded-xl bg-white shadow-2xl">
      <div className="grid w-10 place-items-center" style={{ background: tint }}>
        <Ticket className="h-5 w-5 text-[#0B0F0E]" />
      </div>
      <div className="flex flex-1 flex-col justify-center border-l-2 border-dashed border-[#0B0F0E]/15 px-2">
        <span className="text-[10px] font-bold leading-tight text-[#0B0F0E]">{label}</span>
        <span className="mt-0.5 text-[8.5px] text-[#0B0F0E]/55">Sat · 2 guests</span>
      </div>
    </div>
  );
  return (
    <div className="absolute inset-0 grid place-items-center" style={{ perspective: 700 }}>
      <motion.div className="absolute" style={P3} animate={{ rotate: [-12, -7, -12], x: [-52, -44, -52], y: [-12, -16, -12], rotateY: [-10, 10, -10] }} transition={{ duration: 4, repeat: Infinity }}>
        {ticket("Scuba diving", shade(c, 1.1))}
      </motion.div>
      <motion.div className="absolute" style={P3} animate={{ rotate: [7, 11, 7], x: [46, 52, 46], y: [16, 12, 16], rotateY: [10, -10, 10] }} transition={{ duration: 4, repeat: Infinity }}>
        {ticket("City food walk", "#FFC24B")}
      </motion.div>
      <motion.span className="absolute left-3 top-3 flex items-center gap-1 rounded-lg bg-white px-2 py-1 text-[10px] font-bold text-[#0B0F0E] shadow-lg" animate={{ y: [0, -4, 0] }} transition={{ duration: 2.4, repeat: Infinity }}>
        <MapPin className="h-3.5 w-3.5 text-[#e11d48]" /> Booked
      </motion.span>
    </div>
  );
}

/* =====================================================================
   One scene per product - each shows how that product works
   (designed on a 260 x 144 canvas, centred in whatever box it gets)
===================================================================== */

function Canvas({ children }: { children: ReactNode }) {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div className="relative h-[144px] w-[260px]">{children}</div>
    </div>
  );
}
const CHIP = "flex items-center gap-1.5 rounded-lg bg-white px-2 py-1 text-[10px] font-bold text-[#0B0F0E] shadow-lg";
const loop = (duration: number, times?: number[], delay = 0) => ({ duration, repeat: Infinity, ease: "easeInOut" as const, times, delay });

/* LoyaltyX - AI scans the catalogue and picks the best reward for each member */
function SceneAIPick({ c }: { c: string }) {
  const items = [
    { icon: Gift, label: "Voucher" },
    { icon: Coins, label: "Gold" },
    { icon: Plane, label: "Trip" },
  ];
  return (
    <Canvas>
      <div className="absolute inset-x-7 top-7 flex justify-between">
        {items.map((it, i) => (
          <motion.div
            key={i}
            className="flex h-[76px] w-[62px] flex-col items-center justify-center gap-1.5 rounded-xl bg-white shadow-lg"
            animate={i === 1 ? { y: [0, 0, -12, -12, 0], scale: [1, 1, 1.12, 1.12, 1] } : { opacity: [1, 1, 0.45, 0.45, 1] }}
            transition={loop(4, [0, 0.45, 0.55, 0.88, 1])}
          >
            <span className="grid h-8 w-8 place-items-center rounded-lg" style={{ background: `${c}40`, color: shade(c, 0.45) }}>
              <it.icon className="h-4 w-4" />
            </span>
            <span className="text-[9px] font-bold text-[#0B0F0E]">{it.label}</span>
          </motion.div>
        ))}
      </div>
      <motion.div
        className="absolute top-5 h-[90px] w-12 rounded-full"
        style={{ background: `linear-gradient(90deg, transparent, ${c}cc, transparent)`, filter: "blur(6px)" }}
        animate={{ left: [8, 200, 200], opacity: [0.9, 0.9, 0] }}
        transition={loop(4, [0, 0.45, 0.5])}
      />
      <div className="absolute inset-x-0 top-0 flex justify-center">
        <motion.span className={CHIP} animate={{ opacity: [0, 0, 1, 1, 0], y: [6, 6, 0, 0, 6] }} transition={loop(4, [0, 0.5, 0.58, 0.85, 0.95])}>
          <Sparkles className="h-3 w-3" style={{ color: shade(c, 0.5) }} /> AI pick
        </motion.span>
      </div>
      <span className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#0B0F0E] px-2.5 py-1 text-[9px] font-semibold text-white">Picked for Ravi · Gold dealer</span>
    </Canvas>
  );
}

/* Dealer loyalty - live leaderboard, the leader wears the crown */
function SceneLeaderboard({ c }: { c: string }) {
  const rows = [
    { n: "Sharma Traders", w: [62, 92] },
    { n: "Gupta & Sons", w: [80, 74] },
    { n: "Om Distributors", w: [48, 58] },
  ];
  return (
    <Canvas>
      <div className="absolute inset-x-6 top-5 rounded-2xl bg-white p-3 shadow-xl">
        {rows.map((r, i) => (
          <div key={r.n} className="flex items-center gap-2 py-1">
            <span className="w-3 text-[9px] font-bold text-[#0B0F0E]/50">{i + 1}</span>
            <span className="w-[78px] truncate text-[9.5px] font-semibold text-[#0B0F0E]">{r.n}</span>
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-black/5">
              <motion.div className="h-full rounded-full" style={{ background: i === 0 ? c : shade(c, 0.75) }} animate={{ width: [`${r.w[0]}%`, `${r.w[1]}%`, `${r.w[0]}%`] }} transition={loop(4)} />
            </div>
            {i === 0 && (
              <motion.span animate={{ y: [0, -3, 0], rotate: [-8, 8, -8] }} transition={loop(1.6)}>
                <Crown className="h-3.5 w-3.5 text-[#E0A21B]" />
              </motion.span>
            )}
          </div>
        ))}
      </div>
      <span className={`absolute bottom-3 left-1/2 -translate-x-1/2 ${CHIP}`}>
        <Trophy className="h-3 w-3 text-[#E0A21B]" /> Q3 dealer contest
      </span>
    </Canvas>
  );
}

/* Retailer loyalty - scan the code on the carton, points land instantly */
function SceneScanEarn({ c }: { c: string }) {
  return (
    <Canvas>
      {/* carton */}
      <div className="absolute left-7 top-8 h-[84px] w-[92px] rounded-lg shadow-xl" style={{ background: "linear-gradient(160deg,#e9cf9f,#cfa86b)" }}>
        <div className="absolute inset-x-0 top-0 h-3 rounded-t-lg bg-black/10" />
        <div className="absolute bottom-3 left-1/2 flex h-7 w-14 -translate-x-1/2 items-end gap-[2px] rounded bg-white px-1 pb-1">
          {[3, 1, 2, 1, 3, 2, 1, 3, 1, 2].map((w, i) => (
            <span key={i} className="h-full bg-[#0B0F0E]" style={{ width: w }} />
          ))}
        </div>
        <motion.span className="absolute bottom-[26px] left-1/2 h-[2px] w-16 -translate-x-1/2 rounded bg-red-500 shadow-[0_0_8px_#ef4444]" animate={{ y: [0, 22, 0] }} transition={loop(1.4)} />
      </div>
      {/* phone */}
      <div className="absolute right-8 top-3 h-[118px] w-[64px] rounded-[14px] border-[3px] border-[#0B0F0E] bg-white">
        <div className="mx-auto mt-1 h-1 w-6 rounded bg-[#0B0F0E]" />
        <div className="mt-3 grid place-items-center">
          <ScanLine className="h-6 w-6" style={{ color: shade(c, 0.5) }} />
          <span className="mt-1 text-[8px] font-bold text-[#0B0F0E]">Scanned</span>
        </div>
        <motion.span className="absolute inset-x-1 bottom-3 rounded-md py-1 text-center text-[10px] font-extrabold text-[#0B0F0E]" style={{ background: c }} animate={{ scale: [0.6, 1.1, 1, 1], opacity: [0, 1, 1, 0] }} transition={loop(2.8, [0, 0.2, 0.3, 1])}>
          +50 pts
        </motion.span>
      </div>
      <motion.span className="absolute right-[38px] top-[52px] text-[11px] font-extrabold" style={{ color: shade(c, 1.1) }} animate={{ y: [0, -40], opacity: [1, 0] }} transition={loop(2.8, undefined, 0.4)}>
        +50
      </motion.span>
    </Canvas>
  );
}

/* Influencer loyalty - painters, plumbers, mechanics level up with every job */
function SceneInfluencer({ c }: { c: string }) {
  const R = 30;
  const L = 2 * Math.PI * R;
  return (
    <Canvas>
      <div className="absolute left-1/2 top-1/2 h-[84px] w-[84px] -translate-x-1/2 -translate-y-1/2">
        <svg viewBox="0 0 84 84" className="absolute inset-0 -rotate-90">
          <circle cx="42" cy="42" r={R} stroke="rgba(255,255,255,0.35)" strokeWidth="6" fill="none" />
          <motion.circle cx="42" cy="42" r={R} stroke={c} strokeWidth="6" fill="none" strokeLinecap="round" strokeDasharray={L} animate={{ strokeDashoffset: [L, L * 0.15, L * 0.15, L] }} transition={loop(4, [0, 0.6, 0.9, 1])} />
        </svg>
        <div className="absolute inset-[14px] grid place-items-center rounded-full bg-white shadow-lg">
          <HardHat className="h-6 w-6 text-[#E0A21B]" />
        </div>
      </div>
      <motion.span className={`absolute left-3 top-4 ${CHIP}`} animate={{ opacity: [0, 1, 1, 0], x: [-8, 0, 0, -8] }} transition={loop(4, [0, 0.1, 0.45, 0.55])}>
        <Wrench className="h-3 w-3" /> Plumbing job +80
      </motion.span>
      <motion.span className={`absolute bottom-4 right-3 ${CHIP}`} animate={{ opacity: [0, 0, 1, 1, 0], x: [8, 8, 0, 0, 8] }} transition={loop(4, [0, 0.45, 0.55, 0.9, 1])}>
        <Sparkles className="h-3 w-3 text-[#E0A21B]" /> Pro Painter unlocked
      </motion.span>
    </Canvas>
  );
}

/* Reward store - a live catalogue scrolling inside your app */
function SceneStore({ c }: { c: string }) {
  const tiles = [Gift, Plane, Coins, ShoppingBag, Smartphone, Ticket, Gem, Car];
  return (
    <Canvas>
      <div className="absolute left-1/2 top-2 h-[132px] w-[150px] -translate-x-1/2 overflow-hidden rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between px-2.5 pt-2">
          <span className="text-[9px] font-bold text-[#0B0F0E]">Rewards</span>
          <span className="rounded-full px-1.5 py-0.5 text-[8px] font-bold text-[#0B0F0E]" style={{ background: c }}>4,200 pts</span>
        </div>
        <div className="relative mt-1.5 h-[100px] overflow-hidden px-2">
          <motion.div className="grid grid-cols-3 gap-1.5" animate={{ y: [0, -76] }} transition={{ duration: 5, repeat: Infinity, ease: "linear" }}>
            {[...tiles, ...tiles].map((I, i) => (
              <span key={i} className="grid h-[34px] place-items-center rounded-lg" style={{ background: `${c}${i % 2 ? "30" : "55"}` }}>
                <I className="h-4 w-4" style={{ color: shade(c, 0.4) }} />
              </span>
            ))}
          </motion.div>
        </div>
      </div>
      <motion.span className={`absolute bottom-4 right-3 ${CHIP}`} animate={{ scale: [1, 1.08, 1] }} transition={loop(1.6)}>
        Redeem <Check className="h-3 w-3 text-[#16a34a]" />
      </motion.span>
    </Canvas>
  );
}

/* RewardX - an envelope opens and the reward slides out (email, SMS, WhatsApp) */
function SceneEnvelope({ c }: { c: string }) {
  return (
    <Canvas>
      <div className="absolute left-1/2 top-[46px] h-[74px] w-[116px] -translate-x-1/2" style={{ perspective: 500 }}>
        <motion.div className="absolute inset-x-3 h-[58px] rounded-lg bg-white p-2 shadow-lg" animate={{ y: [24, 24, -34, -34, 24] }} transition={loop(4, [0, 0.3, 0.5, 0.85, 1])}>
          <div className="h-3 w-12 rounded" style={{ background: c }} />
          <p className="mt-1.5 text-[9px] font-extrabold text-[#0B0F0E]">₹1,000 reward</p>
          <p className="text-[7.5px] text-[#0B0F0E]/50">Amazon · Myntra · UPI</p>
        </motion.div>
        <div className="absolute inset-0 rounded-lg shadow-xl" style={{ background: shade(c, 0.85) }} />
        <div className="absolute inset-0 rounded-lg" style={{ background: shade(c, 0.95), clipPath: "polygon(0 100%, 50% 45%, 100% 100%)" }} />
        <motion.div
          className="absolute inset-x-0 top-0 h-[44px] origin-top rounded-t-lg"
          style={{ background: shade(c, 0.72), clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
          animate={{ rotateX: [0, 0, 180, 180, 0] }}
          transition={loop(4, [0, 0.2, 0.32, 0.9, 1])}
        />
      </div>
      <div className="absolute inset-x-0 top-2 flex justify-center gap-1.5">
        {["Email", "SMS", "WhatsApp"].map((t, i) => (
          <motion.span key={t} className="rounded-full bg-white px-2 py-0.5 text-[8.5px] font-bold text-[#0B0F0E] shadow" animate={{ opacity: [0.5, 1, 0.5] }} transition={loop(1.8, undefined, i * 0.3)}>
            {t}
          </motion.span>
        ))}
      </div>
    </Canvas>
  );
}

/* Self-serve B2B portal - bulk gift card order, GST invoice prints out */
function SceneBulkOrder({ c }: { c: string }) {
  return (
    <Canvas>
      <div className="absolute left-6 top-7">
        {[0, 1, 2].map((k) => (
          <motion.div key={k} className="absolute h-[52px] w-[84px] rounded-lg shadow-lg" style={{ background: `linear-gradient(135deg, ${shade(c, 1.1)}, ${shade(c, 0.7)})`, left: k * 8, top: k * 8 }} animate={{ y: [0, -3, 0] }} transition={loop(2, undefined, k * 0.2)}>
            <span className="absolute bottom-1.5 left-2 text-[8px] font-bold text-[#0B0F0E]/70">GIFT CARD</span>
          </motion.div>
        ))}
        <span className="absolute left-[64px] top-[66px] rounded-md bg-[#0B0F0E] px-1.5 py-0.5 text-[10px] font-extrabold text-white">× 500</span>
      </div>
      <div className="absolute right-7 top-2 h-[16px] w-[86px] rounded-t-md bg-[#2b3530]" />
      <div className="absolute right-[34px] top-[18px] h-[112px] w-[72px] overflow-hidden">
        <motion.div className="rounded-b-md bg-white p-2 shadow-lg" animate={{ y: [-110, 0, 0, -110] }} transition={loop(4, [0, 0.35, 0.85, 1])}>
          <p className="text-[8px] font-extrabold text-[#0B0F0E]">GST INVOICE</p>
          {[80, 60, 70, 50].map((w, i) => (
            <span key={i} className="mt-1.5 block h-1 rounded bg-black/10" style={{ width: `${w}%` }} />
          ))}
          <p className="mt-2 text-[9px] font-bold text-[#0B0F0E]">₹5,00,000</p>
        </motion.div>
      </div>
    </Canvas>
  );
}

/* Card issuance - branded cards come off the press, one after another */
function SceneCardPress({ c }: { c: string }) {
  const colors = [c, "#9FD8FF", "#C9B8FF"];
  return (
    <Canvas>
      <div className="absolute left-1/2 top-3 z-10 h-[22px] w-[150px] -translate-x-1/2 rounded-lg bg-[#1e2622] shadow-lg">
        <span className="absolute inset-x-6 bottom-1 h-[3px] rounded bg-black" />
        <motion.span className="absolute right-2 top-1.5 h-2 w-2 rounded-full bg-[#22c55e]" animate={{ opacity: [1, 0.3, 1] }} transition={loop(0.8)} />
      </div>
      <div className="absolute left-1/2 top-[22px] h-[110px] w-[130px] -translate-x-1/2 overflow-hidden">
        {colors.map((col, k) => (
          <motion.div
            key={k}
            className="absolute left-2 h-[72px] w-[114px] rounded-xl p-2 shadow-xl"
            style={{ background: `linear-gradient(135deg, ${col}, ${shade(col, 0.6)})` }}
            animate={{ y: [-80, 14, 14, 140], opacity: [1, 1, 1, 0] }}
            transition={{ duration: 3.6, repeat: Infinity, delay: k * 1.2, times: [0, 0.25, 0.7, 1] }}
          >
            <span className="block h-3 w-4 rounded-sm bg-[#e8c86a]" />
            <span className="mt-5 block text-[8px] font-bold tracking-[0.2em] text-[#0B0F0E]/70">•••• {4417 + k * 1111}</span>
          </motion.div>
        ))}
      </div>
    </Canvas>
  );
}

/* Festive gifting - a hamper under fireworks with a glowing diya */
function SceneFestive({ c }: { c: string }) {
  const bursts = [
    [52, 26, "#FFC24B"],
    [206, 22, "#C9B8FF"],
    [176, 54, "#8CF0B3"],
  ] as const;
  return (
    <Canvas>
      {bursts.map(([x, y, col], k) => (
        <div key={k} className="absolute" style={{ left: x, top: y }}>
          {Array.from({ length: 8 }).map((_, i) => (
            <motion.span
              key={i}
              className="absolute h-1.5 w-1.5 rounded-full"
              style={{ background: col }}
              animate={{ x: [0, Math.cos((i / 8) * 6.28) * 20], y: [0, Math.sin((i / 8) * 6.28) * 20], opacity: [1, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, delay: k * 0.5, ease: "easeOut" }}
            />
          ))}
        </div>
      ))}
      <div className="absolute left-1/2 top-[52px] h-[62px] w-[78px] -translate-x-1/2 rounded-lg shadow-xl" style={{ background: `linear-gradient(160deg, ${shade(c, 1.05)}, ${shade(c, 0.7)})` }}>
        <span className="absolute inset-y-0 left-1/2 w-2.5 -translate-x-1/2 bg-[#E0A21B]" />
        <span className="absolute inset-x-0 top-4 h-2.5 bg-[#E0A21B]" />
        <span className="absolute -top-3 left-1/2 h-5 w-10 -translate-x-1/2 rounded-full border-[3px] border-[#E0A21B]" />
      </div>
      {/* diya */}
      <div className="absolute bottom-4 left-10 h-3 w-8 rounded-b-full bg-[#b45309]" />
      <motion.span className="absolute bottom-[26px] left-[49px] h-4 w-2.5 rounded-full" style={{ background: "radial-gradient(circle at 50% 70%, #fff7c2, #FFC24B 55%, #f97316)" }} animate={{ scaleY: [1, 1.25, 0.95, 1.15, 1], rotate: [-4, 4, -2, 3, -4] }} transition={loop(1.2)} />
      <span className={`absolute bottom-3 right-3 ${CHIP}`}>Diwali hampers</span>
    </Canvas>
  );
}

/* Positions along an ellipse, for orbiting things without rotating the frame */
function orbit(i: number, n: number, rx: number, ry: number, cx: number, cy: number, steps = 24) {
  const xs: number[] = [];
  const ys: number[] = [];
  for (let k = 0; k <= steps; k++) {
    const a = (i / n) * Math.PI * 2 + (k / steps) * Math.PI * 2;
    xs.push(cx + Math.cos(a) * rx);
    ys.push(cy + Math.sin(a) * ry);
  }
  return { left: xs, top: ys };
}

/* SuperGift - one card, many brands to choose from */
function SceneMultiBrand({ c }: { c: string }) {
  const brands = ["A", "M", "F", "Z", "S", "N"];
  const cols = ["#FF9900", "#E91E63", "#2874F0", "#E23744", "#00B5B8", "#7B2FF7"];
  return (
    <Canvas>
      <div className="absolute left-1/2 top-1/2 h-[104px] w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-dashed border-white/50" />
      {brands.map((b, i) => (
        <motion.span
          key={b}
          className="absolute -ml-3.5 -mt-3.5 grid h-7 w-7 place-items-center rounded-full text-[11px] font-extrabold text-white shadow-lg"
          style={{ background: cols[i] }}
          animate={orbit(i, brands.length, 110, 52, 130, 72)}
          transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
        >
          {b}
        </motion.span>
      ))}
      <div className="absolute inset-0 grid place-items-center" style={{ perspective: 500 }}>
        <motion.div className="h-[58px] w-[94px] rounded-xl p-2 shadow-2xl" style={{ background: "linear-gradient(135deg, #111, #333)" }} animate={{ rotateY: [-14, 14, -14] }} transition={loop(4)}>
          <span className="text-[8px] font-bold tracking-[0.18em]" style={{ color: c }}>SUPERGIFT</span>
          <span className="mt-3 block text-[11px] font-extrabold text-white">₹2,000</span>
        </motion.div>
      </div>
    </Canvas>
  );
}

/* Bill payments - the bill gets a PAID stamp */
function SceneBill({ c }: { c: string }) {
  return (
    <Canvas>
      <div className="absolute left-1/2 top-3 h-[120px] w-[110px] -translate-x-1/2 rounded-xl bg-white p-3 shadow-xl">
        <div className="flex items-center gap-1.5">
          <span className="grid h-6 w-6 place-items-center rounded-md" style={{ background: `${c}40` }}>
            <Zap className="h-3.5 w-3.5" style={{ color: shade(c, 0.45) }} />
          </span>
          <span className="text-[8.5px] font-bold text-[#0B0F0E]">Electricity</span>
        </div>
        {[90, 70, 80].map((w, i) => (
          <span key={i} className="mt-2 block h-1 rounded bg-black/10" style={{ width: `${w}%` }} />
        ))}
        <p className="mt-3 text-[9px] text-[#0B0F0E]/50">Amount due</p>
        <p className="text-[14px] font-extrabold text-[#0B0F0E]">₹1,840</p>
        <motion.span className="absolute right-2 top-[52px] rounded-md border-[2.5px] border-[#16a34a] px-1.5 text-[13px] font-extrabold text-[#16a34a]" animate={{ scale: [2.2, 2.2, 1, 1, 2.2], opacity: [0, 0, 1, 1, 0], rotate: -14 }} transition={loop(3, [0, 0.3, 0.42, 0.9, 1])}>
          PAID
        </motion.span>
      </div>
    </Canvas>
  );
}

/* Recharge - the signal bars fill up as the plan goes through */
function SceneSignal({ c }: { c: string }) {
  return (
    <Canvas>
      <div className="absolute left-12 top-3 h-[122px] w-[64px] rounded-[14px] border-[3px] border-[#0B0F0E] bg-white p-2">
        <div className="mx-auto h-1 w-6 rounded bg-[#0B0F0E]" />
        <div className="mt-4 flex h-10 items-end justify-center gap-1">
          {[10, 18, 26, 34].map((h, i) => (
            <motion.span key={i} className="w-2 rounded-sm" style={{ height: h, background: c }} animate={{ opacity: [0.2, 0.2, 1, 1, 0.2] }} transition={loop(3, [0, 0.15 + i * 0.1, 0.25 + i * 0.1, 0.9, 1])} />
          ))}
        </div>
        <p className="mt-3 text-center text-[9px] font-bold text-[#0B0F0E]">5G</p>
      </div>
      <motion.div className="absolute right-7 top-9 rounded-xl bg-white p-2.5 shadow-xl" animate={{ y: [6, 0, 0, 6], opacity: [0, 1, 1, 0] }} transition={loop(3, [0, 0.55, 0.9, 1])}>
        <p className="text-[8.5px] text-[#0B0F0E]/50">Recharged</p>
        <p className="text-[13px] font-extrabold text-[#0B0F0E]">₹299</p>
        <p className="flex items-center gap-1 text-[8.5px] font-semibold text-[#16a34a]">
          <Check className="h-3 w-3" /> 28 days
        </p>
      </motion.div>
    </Canvas>
  );
}

/* Gift Card API - a request goes in, voucher codes come out */
function SceneVoucherAPI({ c }: { c: string }) {
  return (
    <Canvas>
      <div className="absolute left-3 top-6 w-[108px] rounded-xl bg-[#0B0F0E] p-2.5 font-mono text-[8px] leading-relaxed text-white/80 shadow-xl">
        <span style={{ color: c }}>POST</span> /giftcards
        <br />
        {"{ brand: AMZN,"}
        <br />
        {"  qty: 3 }"}
        <motion.span className="ml-0.5 inline-block h-2.5 w-1 bg-white align-middle" animate={{ opacity: [1, 0] }} transition={{ duration: 0.8, repeat: Infinity }} />
      </div>
      {[0, 1, 2].map((k) => (
        <motion.div key={k} className="absolute right-4 h-[30px] w-[112px] rounded-lg bg-white px-2 py-1 shadow-lg" style={{ top: 14 + k * 38 }} animate={{ x: [-60, 0, 0, 0], opacity: [0, 1, 1, 0] }} transition={{ duration: 3.6, repeat: Infinity, delay: k * 0.35, times: [0, 0.15, 0.85, 1] }}>
          <p className="text-[7.5px] font-bold" style={{ color: shade(c, 0.5) }}>AMAZON ₹500</p>
          <p className="font-mono text-[9px] font-bold text-[#0B0F0E]">{["7F2K-9QX4", "M3ZP-11AB", "K8WD-62LT"][k]}</p>
        </motion.div>
      ))}
    </Canvas>
  );
}

/* Travel API - one globe, six kinds of travel orbiting it */
function SceneTravelOrbit({ c }: { c: string }) {
  const icons = [Plane, BusFront, TrainFront, BedDouble, Palmtree, Ticket];
  return (
    <Canvas>
      <div className="absolute left-1/2 top-1/2 h-[104px] w-[210px] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-dashed border-white/60" />
      {icons.map((I, i) => (
        <motion.span
          key={i}
          className="absolute -ml-3.5 -mt-3.5 grid h-7 w-7 place-items-center rounded-full bg-white shadow-lg"
          animate={orbit(i, icons.length, 105, 52, 130, 72)}
          transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
        >
          <I className="h-3.5 w-3.5 text-[#0B0F0E]" />
        </motion.span>
      ))}
      <div className="absolute inset-0 grid place-items-center">
        <motion.span className="grid h-14 w-14 place-items-center rounded-full shadow-xl" style={{ background: `radial-gradient(circle at 35% 30%, ${shade(c, 1.3)}, ${shade(c, 0.6)})` }} animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }}>
          <Globe className="h-7 w-7 text-white" />
        </motion.span>
      </div>
    </Canvas>
  );
}

/* Flights API - a boarding pass with the seat being assigned */
function SceneBoarding({ c }: { c: string }) {
  return (
    <Canvas>
      <div className="absolute inset-0 grid place-items-center">
      <motion.div className="flex h-[92px] w-[210px] overflow-hidden rounded-2xl bg-white shadow-2xl" animate={{ rotate: [-3, 2, -3] }} transition={loop(5)}>
        <div className="flex-1 p-3">
          <p className="text-[8px] font-bold tracking-[0.16em] text-[#0B0F0E]/45">BOARDING PASS</p>
          <div className="mt-1.5 flex items-center justify-between">
            <span className="text-[17px] font-extrabold text-[#0B0F0E]">DEL</span>
            <div className="relative mx-2 h-px flex-1 border-t border-dashed border-black/25">
              <motion.span className="absolute -top-2" animate={{ left: ["0%", "80%"] }} transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}>
                <Plane className="h-4 w-4" style={{ color: shade(c, 0.5) }} />
              </motion.span>
            </div>
            <span className="text-[17px] font-extrabold text-[#0B0F0E]">BOM</span>
          </div>
          <div className="mt-2 flex gap-4 text-[8px] text-[#0B0F0E]/50">
            <span>
              GATE <b className="block text-[11px] text-[#0B0F0E]">22B</b>
            </span>
            <span>
              SEAT
              <span className="relative block h-[14px] overflow-hidden">
                <motion.span className="block text-[11px] font-bold text-[#0B0F0E]" animate={{ y: [0, 0, -14, -14, -28] }} transition={loop(3, [0, 0.3, 0.4, 0.8, 0.9])}>
                  <span className="block h-[14px]">--</span>
                  <span className="block h-[14px]">14A</span>
                  <span className="block h-[14px]">14A</span>
                </motion.span>
              </span>
            </span>
            <span>
              TIME <b className="block text-[11px] text-[#0B0F0E]">06:40</b>
            </span>
          </div>
        </div>
        <div className="flex w-10 flex-col justify-center gap-[3px] border-l-2 border-dashed border-black/15 px-2" style={{ background: `${c}33` }}>
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className="h-[2px] rounded bg-[#0B0F0E]" style={{ width: `${50 + ((i * 37) % 50)}%` }} />
          ))}
        </div>
      </motion.div>
      </div>
    </Canvas>
  );
}

/* Merchandise API - a truck delivers the order to the door */
function SceneDelivery({ c }: { c: string }) {
  return (
    <Canvas>
      <div className="absolute inset-x-3 bottom-7 h-[3px] rounded" style={{ background: "repeating-linear-gradient(90deg, rgba(255,255,255,0.7) 0 10px, transparent 10px 18px)" }} />
      <div className="absolute bottom-9 right-5 grid h-14 w-14 place-items-center rounded-xl bg-white shadow-lg">
        <Home className="h-7 w-7 text-[#0B0F0E]" />
      </div>
      <motion.div className="absolute bottom-8" animate={{ left: [6, 150, 150, 6] }} transition={loop(4, [0, 0.45, 0.8, 1])}>
        <div className="grid h-11 w-16 place-items-center rounded-lg shadow-lg" style={{ background: c }}>
          <Truck className="h-6 w-6 text-[#0B0F0E]" />
        </div>
      </motion.div>
      <motion.div className="absolute bottom-[86px] right-[30px]" animate={{ opacity: [0, 0, 1, 1, 0], y: [-6, -6, 0, 0, -6] }} transition={loop(4, [0, 0.45, 0.52, 0.8, 0.9])}>
        <span className={CHIP}>
          <Package className="h-3 w-3" /> Delivered <Check className="h-3 w-3 text-[#16a34a]" />
        </span>
      </motion.div>
    </Canvas>
  );
}

/* BBPS API - every utility flows into one hub and gets paid */
function SceneUtility({ c }: { c: string }) {
  const items = [
    { I: Zap, x: 20, y: 20 },
    { I: Droplets, x: 20, y: 96 },
    { I: Flame, x: 212, y: 20 },
    { I: Wifi, x: 212, y: 96 },
  ];
  return (
    <Canvas>
      <svg className="absolute inset-0" viewBox="0 0 260 144">
        {items.map((it, i) => (
          <g key={i}>
            <path d={`M${it.x + 14} ${it.y + 14} L130 72`} stroke="rgba(255,255,255,0.5)" strokeDasharray="3 4" />
            <motion.circle r="3" fill={c} animate={{ cx: [it.x + 14, 130], cy: [it.y + 14, 72] }} transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.4, ease: "easeIn" }} />
          </g>
        ))}
      </svg>
      {items.map(({ I, x, y }, i) => (
        <span key={i} className="absolute grid h-7 w-7 place-items-center rounded-lg bg-white shadow-lg" style={{ left: x, top: y }}>
          <I className="h-3.5 w-3.5 text-[#0B0F0E]" />
        </span>
      ))}
      <div className="absolute inset-0 grid place-items-center">
        <motion.div className="grid h-14 w-14 place-items-center rounded-2xl bg-[#0B0F0E] text-[10px] font-extrabold text-white shadow-xl" animate={{ scale: [1, 1.06, 1] }} transition={loop(1.6)}>
          BBPS
        </motion.div>
      </div>
      <div className="absolute inset-x-0 bottom-1 flex justify-center">
        <motion.span className={CHIP} animate={{ opacity: [0.6, 1, 0.6] }} transition={loop(1.6)}>
          <Check className="h-3 w-3 text-[#16a34a]" /> 4 bills paid
        </motion.span>
      </div>
    </Canvas>
  );
}

/* FSA - geo-tagged check-in at the outlet with a selfie */
function SceneCheckin({ c }: { c: string }) {
  return (
    <Canvas>
      <div className="absolute inset-3 rounded-2xl" style={{ background: `repeating-linear-gradient(0deg, rgba(255,255,255,0.25) 0 1px, transparent 1px 16px), repeating-linear-gradient(90deg, rgba(255,255,255,0.25) 0 1px, transparent 1px 16px), ${shade(c, 1.15)}` }} />
      <div className="absolute left-[78px] top-[50px]">
        <motion.span className="absolute -left-6 -top-6 h-12 w-12 rounded-full border-2" style={{ borderColor: shade(c, 0.5) }} animate={{ scale: [0.5, 1.6], opacity: [0.8, 0] }} transition={{ duration: 1.8, repeat: Infinity }} />
        <motion.span className="absolute -left-3 -top-8" animate={{ y: [-20, 0, 0], opacity: [0, 1, 1] }} transition={loop(3, [0, 0.2, 1])}>
          <MapPin className="h-7 w-7 fill-[#ef4444] text-white" />
        </motion.span>
      </div>
      <motion.div className="absolute right-5 top-5 w-[96px] rounded-xl bg-white p-2 shadow-xl" animate={{ opacity: [0, 0, 1, 1, 0], x: [10, 10, 0, 0, 10] }} transition={loop(3, [0, 0.25, 0.35, 0.9, 1])}>
        <div className="flex items-center gap-1.5">
          <span className="grid h-7 w-7 place-items-center rounded-full" style={{ background: `${c}55` }}>
            <Camera className="h-3.5 w-3.5 text-[#0B0F0E]" />
          </span>
          <span className="text-[8.5px] font-bold leading-tight text-[#0B0F0E]">
            Checked in
            <span className="block font-medium text-[#0B0F0E]/50">10:42 · Store #18</span>
          </span>
        </div>
      </motion.div>
    </Canvas>
  );
}

/* CRM - a lead moves through the pipeline to Won */
function ScenePipeline({ c }: { c: string }) {
  const cols = ["Lead", "Demo", "Won"];
  return (
    <Canvas>
      <div className="absolute inset-x-4 top-4 flex gap-2">
        {cols.map((t) => (
          <div key={t} className="h-[112px] flex-1 rounded-xl bg-white/80 p-1.5 shadow-md">
            <p className="text-[8.5px] font-bold text-[#0B0F0E]/60">{t}</p>
            <span className="mt-1.5 block h-5 rounded-md bg-black/[0.06]" />
            <span className="mt-1 block h-5 rounded-md bg-black/[0.06]" />
          </div>
        ))}
      </div>
      <motion.div
        className="absolute top-[70px] h-7 w-[64px] rounded-lg px-1.5 py-1 text-[8px] font-bold shadow-lg"
        animate={{ left: [22, 22, 98, 98, 174, 174], background: ["#ffffff", "#ffffff", "#ffffff", "#ffffff", c, c] }}
        transition={loop(5, [0, 0.2, 0.35, 0.55, 0.7, 1])}
      >
        <span className="text-[#0B0F0E]">Acme Corp</span>
        <span className="block text-[7.5px] font-semibold text-[#0B0F0E]/55">₹4.2L</span>
      </motion.div>
    </Canvas>
  );
}

/* Target management - the arrow lands in the bullseye */
function SceneTarget({ c }: { c: string }) {
  return (
    <Canvas>
      <div className="absolute left-[54px] top-1/2 -translate-y-1/2">
        {[52, 38, 24, 10].map((r, i) => (
          <span key={r} className="absolute rounded-full" style={{ width: r * 2, height: r * 2, left: -r, top: -r, background: i % 2 ? "#ffffff" : i === 3 ? "#ef4444" : c, boxShadow: i === 0 ? "0 10px 30px rgba(0,0,0,0.25)" : undefined }} />
        ))}
        <motion.div className="absolute -top-[2px] h-[4px] w-[86px] origin-left rounded bg-[#0B0F0E]" style={{ left: 0 }} animate={{ x: [160, 0, 0, 160], opacity: [0, 1, 1, 0] }} transition={loop(3, [0, 0.25, 0.85, 1])}>
          <span className="absolute -right-1 -top-[5px] h-3.5 w-4 bg-[#ef4444]" style={{ clipPath: "polygon(0 50%, 100% 0, 70% 50%, 100% 100%)" }} />
        </motion.div>
      </div>
      <div className="absolute right-5 top-1/2 w-[92px] -translate-y-1/2 rounded-xl bg-white p-2.5 shadow-xl">
        <p className="text-[8.5px] text-[#0B0F0E]/50">Monthly target</p>
        <p className="text-[15px] font-extrabold text-[#0B0F0E]">92%</p>
        <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-black/10">
          <motion.div className="h-full rounded-full" style={{ background: c }} animate={{ width: ["10%", "92%", "92%", "10%"] }} transition={loop(3, [0, 0.4, 0.9, 1])} />
        </div>
      </div>
    </Canvas>
  );
}

/* Scheme & offers - hanging scheme tags swinging */
function SceneScheme({ c }: { c: string }) {
  const tags = ["10% off", "Buy 10 get 1", "Slab bonus"];
  return (
    <Canvas>
      <div className="absolute inset-x-4 top-3 h-[2px] rounded bg-white/70" />
      {tags.map((t, i) => (
        <motion.div key={t} className="absolute top-3 origin-top" style={{ left: 22 + i * 78 }} animate={{ rotate: [-8, 8, -8] }} transition={loop(2.4, undefined, i * 0.3)}>
          <span className="mx-auto block h-6 w-px bg-white/80" />
          <div className="relative flex h-[66px] w-[62px] flex-col items-center justify-center rounded-xl shadow-lg" style={{ background: i === 1 ? c : "#ffffff" }}>
            <span className="absolute top-1.5 h-2 w-2 rounded-full bg-black/15" />
            <Percent className="h-4 w-4 text-[#0B0F0E]" />
            <span className="mt-1 px-1 text-center text-[8.5px] font-extrabold leading-tight text-[#0B0F0E]">{t}</span>
          </div>
        </motion.div>
      ))}
    </Canvas>
  );
}

/* Pricing management - price lists update region by region */
function ScenePriceTags({ c }: { c: string }) {
  const rows = [
    ["North", "₹1,240", "₹1,260"],
    ["South", "₹1,215", "₹1,230"],
    ["West", "₹1,250", "₹1,275"],
  ];
  return (
    <Canvas>
      <div className="absolute left-1/2 top-4 w-[180px] -translate-x-1/2 rounded-xl bg-white p-2.5 shadow-xl">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1 text-[9px] font-bold text-[#0B0F0E]">
            <Tag className="h-3 w-3" /> SKU · Paint 20L
          </span>
          <span className="flex items-center gap-0.5 rounded px-1 text-[7.5px] font-bold text-[#0B0F0E]" style={{ background: c }}>
            <Check className="h-2.5 w-2.5" /> Published
          </span>
        </div>
        {rows.map(([r, a, b], i) => (
          <div key={r} className="mt-1.5 flex items-center justify-between border-t border-black/5 pt-1.5">
            <span className="text-[9px] text-[#0B0F0E]/60">{r}</span>
            <span className="relative h-[13px] w-[48px] overflow-hidden text-right">
              <motion.span className="absolute right-0 top-0 text-[9.5px] font-bold text-[#0B0F0E]" animate={{ y: [0, 0, -13, -13, 0] }} transition={loop(4, [0, 0.3 + i * 0.08, 0.38 + i * 0.08, 0.9, 1])}>
                <span className="block h-[13px]">{a}</span>
                <span className="block h-[13px] text-[#16a34a]">{b}</span>
              </motion.span>
            </span>
          </div>
        ))}
      </div>
    </Canvas>
  );
}

/* Incentive management - coins stack up as sales come in */
function SceneCoinStack({ c }: { c: string }) {
  const stacks = [3, 5, 4, 7];
  return (
    <Canvas>
      <div className="absolute bottom-6 left-8 flex items-end gap-5">
        {stacks.map((n, s) => (
          <div key={s} className="relative w-9" style={{ height: n * 9 + 8 }}>
            {Array.from({ length: n }).map((_, k) => (
              <motion.span
                key={k}
                className="absolute left-0 h-[10px] w-9 rounded-[50%] border-b-[3px]"
                style={{ bottom: k * 9, background: "radial-gradient(circle at 40% 35%, #ffe08a, #FFC24B 60%, #d99a1e)", borderColor: "#b7791f" }}
                animate={{ y: [-40, 0, 0], opacity: [0, 1, 1] }}
                transition={{ duration: 3.2, repeat: Infinity, delay: s * 0.25 + k * 0.12, times: [0, 0.2, 1] }}
              />
            ))}
          </div>
        ))}
      </div>
      <motion.span className={`absolute right-3 top-3 ${CHIP}`} animate={{ scale: [1, 1.06, 1] }} transition={loop(1.6)}>
        <IndianRupee className="h-3 w-3" style={{ color: shade(c, 0.5) }} /> 12,400 earned
      </motion.span>
    </Canvas>
  );
}

/* Order management - an order moves from placed to delivered */
function SceneOrderFlow({ c }: { c: string }) {
  const steps = ["Placed", "Packed", "Shipped", "Delivered"];
  return (
    <Canvas>
      <div className="absolute left-1/2 top-4 w-[124px] -translate-x-1/2 rounded-xl bg-white px-2.5 py-2 shadow-xl">
        <p className="text-[8px] text-[#0B0F0E]/50">Order</p>
        <p className="text-[11px] font-extrabold text-[#0B0F0E]">#OD-2041 · 48 units</p>
      </div>
      <div className="absolute inset-x-6 top-[86px] h-[3px] rounded bg-black/15" />
      <motion.div className="absolute left-6 top-[86px] h-[3px] rounded" style={{ background: c }} animate={{ width: [0, 208, 208, 0] }} transition={loop(4.4, [0, 0.7, 0.92, 1])} />
      {steps.map((s, i) => (
        <div key={s} className="absolute top-[78px] flex flex-col items-center" style={{ left: 24 + i * 69 - 9 }}>
          <motion.span className="grid h-[19px] w-[19px] place-items-center rounded-full border-2 border-white" animate={{ background: ["#ffffff", "#ffffff", c, c, "#ffffff"] }} transition={loop(4.4, [0, i * 0.22, i * 0.22 + 0.04, 0.92, 1])}>
            <Check className="h-3 w-3 text-[#0B0F0E]" />
          </motion.span>
          <span className="mt-1.5 rounded bg-white/90 px-1 text-[8px] font-bold text-[#0B0F0E] shadow">{s}</span>
        </div>
      ))}
    </Canvas>
  );
}

/* Inventory - stock drains, low-stock alert, restocked */
function SceneShelf({ c }: { c: string }) {
  return (
    <Canvas>
      <div className="absolute left-6 top-4 h-[116px] w-[120px] rounded-xl border-[3px] border-white/80 bg-white/20">
        {[0, 1, 2].map((r) => (
          <div key={r} className="absolute inset-x-1.5 flex gap-1" style={{ top: 8 + r * 36 }}>
            {Array.from({ length: 4 }).map((_, k) => (
              <motion.span
                key={k}
                className="h-6 flex-1 rounded"
                style={{ background: r === 1 ? shade(c, 0.85) : "#d7b98a" }}
                animate={r === 1 && k > 0 ? { opacity: [1, 1, 0, 0, 1], scale: [1, 1, 0.6, 0.6, 1] } : undefined}
                transition={r === 1 ? loop(4, [0, 0.15 + k * 0.08, 0.2 + k * 0.08, 0.75, 0.85]) : undefined}
              />
            ))}
            <span className="absolute -bottom-1.5 inset-x-0 h-[3px] rounded bg-white/80" />
          </div>
        ))}
      </div>
      <motion.span className={`absolute right-4 top-8 ${CHIP}`} animate={{ opacity: [0, 0, 1, 1, 0] }} transition={loop(4, [0, 0.42, 0.48, 0.72, 0.76])}>
        <span className="h-2 w-2 rounded-full bg-[#ef4444]" /> Low stock · SKU 204
      </motion.span>
      <motion.span className={`absolute bottom-8 right-4 ${CHIP}`} animate={{ opacity: [0, 0, 1, 1, 0] }} transition={loop(4, [0, 0.76, 0.82, 0.95, 1])}>
        <Check className="h-3 w-3 text-[#16a34a]" /> Restocked
      </motion.span>
    </Canvas>
  );
}

/* PIM - a product record fills in and goes out to every channel */
function SceneProductCard({ c }: { c: string }) {
  const fields = ["SKU", "HSN", "MRP", "Images"];
  return (
    <Canvas>
      <div className="absolute left-5 top-3 flex h-[122px] w-[132px] flex-col rounded-xl bg-white p-2.5 shadow-xl">
        <div className="grid h-9 place-items-center rounded-lg" style={{ background: `${c}40` }}>
          <ImageIcon className="h-4 w-4" style={{ color: shade(c, 0.45) }} />
        </div>
        {fields.map((f, i) => (
          <div key={f} className="mt-1.5 flex items-center gap-1.5">
            <span className="w-9 text-[8px] font-semibold text-[#0B0F0E]/55">{f}</span>
            <motion.span className="h-1.5 rounded bg-black/15" animate={{ width: [0, 52, 52, 0] }} transition={loop(4, [0, 0.12 + i * 0.12, 0.9, 1])} />
            <motion.span animate={{ opacity: [0, 0, 1, 1, 0] }} transition={loop(4, [0, 0.12 + i * 0.12, 0.16 + i * 0.12, 0.9, 1])}>
              <Check className="h-3 w-3 text-[#16a34a]" />
            </motion.span>
          </div>
        ))}
      </div>
      <div className="absolute right-4 top-4 flex flex-col gap-2">
        {["Website", "Dealer app", "Marketplace"].map((t, i) => (
          <motion.span key={t} className={CHIP} animate={{ opacity: [0, 0, 1, 1, 0], x: [10, 10, 0, 0, 10] }} transition={loop(4, [0, 0.6 + i * 0.06, 0.66 + i * 0.06, 0.92, 1])}>
            {t}
          </motion.span>
        ))}
      </div>
    </Canvas>
  );
}

/* ERP - finance, purchase and sales turning together */
function SceneGears({ c }: { c: string }) {
  const gears = [
    { x: 50, y: 58, s: 64, d: 1, label: "Finance", col: c },
    { x: 118, y: 34, s: 48, d: -1, label: "Purchase", col: shade(c, 0.55) },
    { x: 150, y: 80, s: 56, d: 1, label: "Sales", col: shade(c, 0.78) },
  ];
  return (
    <Canvas>
      {gears.map((g) => (
        <div key={g.label} className="absolute" style={{ left: g.x, top: g.y }}>
          <motion.span className="block" animate={{ rotate: 360 * g.d }} transition={{ duration: 6, repeat: Infinity, ease: "linear" }}>
            <Cog style={{ width: g.s, height: g.s, color: g.col }} strokeWidth={2.2} />
          </motion.span>
          <span className="absolute left-1/2 top-full mt-0.5 -translate-x-1/2 whitespace-nowrap rounded bg-white/90 px-1 text-[8.5px] font-bold text-[#0B0F0E] shadow">{g.label}</span>
        </div>
      ))}
    </Canvas>
  );
}

/* Employee rewards - a spot-award medal swings in */
function SceneMedal({ c }: { c: string }) {
  return (
    <Canvas>
      <motion.div className="absolute left-1/2 top-0 origin-top" style={{ marginLeft: -30 }} animate={{ rotate: [-10, 10, -10] }} transition={loop(2.8)}>
        <div className="flex justify-center gap-1">
          <span className="block h-12 w-5 -skew-x-12" style={{ background: c }} />
          <span className="block h-12 w-5 skew-x-12" style={{ background: shade(c, 0.7) }} />
        </div>
        <div className="-mt-2 grid h-[60px] w-[60px] place-items-center rounded-full shadow-xl" style={{ background: "radial-gradient(circle at 35% 30%, #fff1b8, #FFC24B 55%, #c98a12)" }}>
          <Award className="h-7 w-7 text-[#7a4b00]" />
        </div>
      </motion.div>
      {[[40, 40], [210, 30], [196, 100], [56, 104]].map(([x, y], i) => (
        <motion.span key={i} className="absolute" style={{ left: x, top: y }} animate={{ scale: [0, 1, 0], rotate: [0, 90] }} transition={loop(1.8, undefined, i * 0.4)}>
          <Sparkles className="h-4 w-4 text-white" />
        </motion.span>
      ))}
      <span className={`absolute bottom-2 left-1/2 -translate-x-1/2 ${CHIP}`}>Spot award · Priya</span>
    </Canvas>
  );
}

/* Payroll - payslip adds up and salary is credited */
function ScenePayslip({ c }: { c: string }) {
  const rows = [
    ["Basic", "42,000"],
    ["HRA", "16,800"],
    ["Incentive", "6,200"],
  ];
  return (
    <Canvas>
      <div className="absolute left-6 top-3 w-[128px] rounded-xl bg-white p-2.5 shadow-xl">
        <p className="text-[8.5px] font-extrabold tracking-[0.14em] text-[#0B0F0E]/60">PAYSLIP · NOV</p>
        {rows.map(([k, v], i) => (
          <motion.div key={k} className="mt-1.5 flex justify-between text-[9px]" animate={{ opacity: [0.2, 1, 1, 0.2] }} transition={loop(4, [0, 0.12 + i * 0.1, 0.9, 1])}>
            <span className="text-[#0B0F0E]/55">{k}</span>
            <span className="font-bold text-[#0B0F0E]">₹{v}</span>
          </motion.div>
        ))}
        <div className="mt-2 flex justify-between border-t border-dashed border-black/15 pt-1.5 text-[10px] font-extrabold text-[#0B0F0E]">
          <span>Net pay</span>
          <span>₹65,000</span>
        </div>
      </div>
      <motion.div className="absolute right-4 top-1/2 -translate-y-1/2 rounded-xl p-2.5 shadow-xl" style={{ background: c }} animate={{ x: [-30, 0, 0, -30], opacity: [0, 1, 1, 0] }} transition={loop(4, [0, 0.5, 0.9, 1])}>
        <Banknote className="h-5 w-5 text-[#0B0F0E]" />
        <p className="mt-1 text-[9px] font-extrabold text-[#0B0F0E]">Credited</p>
        <p className="text-[8px] font-semibold text-[#0B0F0E]/70">HDFC ••21</p>
      </motion.div>
    </Canvas>
  );
}

/* Custom mobile & web apps - laptop, tablet and phone built together */
function SceneDevices({ c }: { c: string }) {
  const Screen = ({ k }: { k: number }) => (
    <div className="flex h-full flex-col gap-1 p-1.5">
      <motion.span className="h-2 rounded" style={{ background: c }} animate={{ width: ["30%", "70%", "30%"] }} transition={loop(3, undefined, k * 0.3)} />
      <span className="h-1.5 w-3/4 rounded bg-black/10" />
      <div className="mt-auto grid grid-cols-3 gap-1">
        {[0, 1, 2].map((i) => (
          <motion.span key={i} className="h-3 rounded" style={{ background: `${c}66` }} animate={{ opacity: [0.4, 1, 0.4] }} transition={loop(2, undefined, i * 0.25 + k * 0.2)} />
        ))}
      </div>
    </div>
  );
  return (
    <Canvas>
      <div className="absolute left-6 top-5">
        <div className="h-[78px] w-[124px] overflow-hidden rounded-t-lg border-[3px] border-[#0B0F0E] bg-white">
          <Screen k={0} />
        </div>
        <div className="-ml-3 h-2 w-[148px] rounded-b-lg bg-[#2b3530]" />
      </div>
      <motion.div className="absolute right-[52px] top-[38px] h-[74px] w-[56px] overflow-hidden rounded-lg border-[3px] border-[#0B0F0E] bg-white shadow-xl" animate={{ y: [0, -4, 0] }} transition={loop(3)}>
        <Screen k={1} />
      </motion.div>
      <motion.div className="absolute right-4 top-[56px] h-[66px] w-[34px] overflow-hidden rounded-[9px] border-[3px] border-[#0B0F0E] bg-white shadow-xl" animate={{ y: [0, -5, 0] }} transition={loop(3, undefined, 0.4)}>
        <Screen k={2} />
      </motion.div>
    </Canvas>
  );
}

/* UPI rewards - an SMS claim link, one tap, money in the bank */
function SceneClaimLink({ c }: { c: string }) {
  return (
    <Canvas>
      <div className="absolute left-10 top-2 h-[128px] w-[72px] rounded-[16px] border-[3px] border-[#0B0F0E] bg-white p-1.5">
        <div className="mx-auto h-1 w-6 rounded bg-[#0B0F0E]" />
        <motion.div className="mt-3 rounded-lg rounded-tl-none bg-[#f1f5f9] p-1.5" animate={{ opacity: [0, 1, 1, 1], y: [8, 0, 0, 0] }} transition={loop(4, [0, 0.12, 0.9, 1])}>
          <p className="text-[7px] leading-tight text-[#0B0F0E]">You won ₹100! Claim:</p>
          <p className="text-[7px] font-bold text-[#2563eb] underline">bt.link/x7Q</p>
        </motion.div>
        <motion.div className="mt-2 grid h-9 place-items-center rounded-lg" style={{ background: c }} animate={{ opacity: [0, 0, 1, 1, 0] }} transition={loop(4, [0, 0.4, 0.48, 0.9, 1])}>
          <span className="flex items-center gap-1 text-[8px] font-extrabold text-[#0B0F0E]">
            <Check className="h-3 w-3" /> ₹100 sent
          </span>
        </motion.div>
      </div>
      <motion.span className="absolute left-[84px] top-[52px] h-5 w-5 rounded-full border-2 border-[#0B0F0E] bg-white/70" animate={{ scale: [1, 1, 0.7, 1, 1], opacity: [0, 0, 1, 0, 0] }} transition={loop(4, [0, 0.28, 0.34, 0.42, 1])} />
      <motion.div className="absolute right-6 top-1/2 -translate-y-1/2 rounded-xl bg-white p-2.5 shadow-xl" animate={{ x: [-20, -20, 0, 0, -20], opacity: [0, 0, 1, 1, 0] }} transition={loop(4, [0, 0.5, 0.6, 0.9, 1])}>
        <Landmark className="h-5 w-5 text-[#0B0F0E]" />
        <p className="mt-1 text-[9px] font-extrabold text-[#0B0F0E]">Bank account</p>
        <p className="text-[8px] font-semibold text-[#16a34a]">+ ₹100 via UPI</p>
      </motion.div>
    </Canvas>
  );
}

/* Payouts - a bulk batch goes out from your own current account */
function ScenePayoutBatch({ c }: { c: string }) {
  const rows = [
    ["Sharma Traders", "₹48,200", "IMPS"],
    ["Priya S.", "₹62,500", "NEFT"],
    ["Anil (Mechanic)", "₹350", "UPI"],
  ];
  return (
    <Canvas>
      <div className="absolute left-3 top-1/2 grid h-[70px] w-[58px] -translate-y-1/2 place-items-center rounded-xl bg-[#0B0F0E] text-center shadow-xl">
        <Landmark className="h-5 w-5 text-white" />
        <span className="-mt-2 px-1 text-[7px] font-semibold leading-tight text-white/70">Your current account</span>
      </div>
      <svg className="absolute inset-0" viewBox="0 0 260 144">
        {[34, 72, 110].map((y, i) => (
          <g key={y}>
            <path d={`M62 72 C 80 72, 80 ${y}, 96 ${y}`} stroke="rgba(255,255,255,0.45)" strokeDasharray="3 4" fill="none" />
            <motion.circle r="3" fill={c} animate={{ cx: [62, 96], cy: [72, y], opacity: [1, 0] }} transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.5, ease: "easeIn" }} />
          </g>
        ))}
      </svg>
      <div className="absolute right-3 top-2 w-[156px] space-y-1.5">
        {rows.map(([n, a, m], i) => (
          <div key={n} className="flex items-center gap-1.5 rounded-lg bg-white px-2 py-1.5 shadow-md">
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[8.5px] font-bold text-[#0B0F0E]">{n}</span>
              <span className="block text-[7.5px] text-[#0B0F0E]/50">{m}</span>
            </span>
            <span className="text-[9px] font-extrabold text-[#0B0F0E]">{a}</span>
            <motion.span className="grid h-4 w-4 place-items-center rounded-full bg-[#22c55e]" animate={{ scale: [0, 0, 1, 1, 0] }} transition={loop(3.6, [0, 0.15 + i * 0.18, 0.22 + i * 0.18, 0.92, 1])}>
              <Check className="h-2.5 w-2.5 text-white" strokeWidth={3} />
            </motion.span>
          </div>
        ))}
        <div className="flex justify-end">
          <span className="rounded-full px-2 py-0.5 text-[8.5px] font-extrabold text-[#0B0F0E]" style={{ background: c }}>1,200 / 1,200 paid</span>
        </div>
      </div>
    </Canvas>
  );
}

type SceneFn = (c: string) => ReactNode;

const BY_SLUG: Record<string, SceneFn> = {
  // loyalty
  "channel-loyalty": (c) => <SceneNetwork c={c} />,
  loyaltyx: (c) => <SceneAIPick c={c} />,
  "dealer-loyalty": (c) => <SceneLeaderboard c={c} />,
  "retailer-loyalty": (c) => <SceneScanEarn c={c} />,
  "influencer-loyalty": (c) => <SceneInfluencer c={c} />,
  "customer-loyalty": (c) => <SceneTiers c={c} />,
  // rewards
  "reward-store": (c) => <SceneStore c={c} />,
  rewardx: (c) => <SceneEnvelope c={c} />,
  "upi-rewards": (c) => <SceneClaimLink c={c} />,
  "self-serve-portal": (c) => <SceneBulkOrder c={c} />,
  "qr-cashtoken": (c) => <SceneQr c={c} />,
  "siripay-reward-card": (c) => <SceneCard c={c} label="REWARD+" />,
  "card-issuance": (c) => <SceneCardPress c={c} />,
  // payments
  payouts: (c) => <ScenePayoutBatch c={c} />,
  "payment-gateway": (c) => <SceneShield c={c} />,
  "bill-payments": (c) => <SceneBill c={c} />,
  recharge: (c) => <SceneSignal c={c} />,
  // apis
  "gift-card-api": (c) => <SceneVoucherAPI c={c} />,
  "travel-api": (c) => <SceneTravelOrbit c={c} />,
  "flights-api": (c) => <SceneBoarding c={c} />,
  "bus-api": (c) => <SceneBus c={c} />,
  "train-api": (c) => <SceneTrain c={c} />,
  "hotels-api": (c) => <SceneHotel c={c} />,
  "holiday-packages-api": (c) => <SceneHoliday c={c} />,
  "experiences-api": (c) => <SceneExperience c={c} />,
  "gold-silver-api": () => <SceneGold />,
  "merchandise-api": (c) => <SceneDelivery c={c} />,
  "bbps-api": (c) => <SceneUtility c={c} />,
  "verification-apis": (c) => <SceneVerify c={c} />,
  // build
  "fintech-app": (c) => <ScenePhone c={c} />,
  "custom-app": (c) => <SceneDevices c={c} />,
  "custom-software": (c) => <SceneCode c={c} />,
  // business software
  fsa: (c) => <SceneCheckin c={c} />,
  crm: (c) => <ScenePipeline c={c} />,
  erp: (c) => <SceneGears c={c} />,
  // management suite
  "warehouse-management": (c) => <SceneBoxes c={c} />,
  "sales-force-automation": (c) => <SceneRoute c={c} />,
  "order-management": (c) => <SceneOrderFlow c={c} />,
  "product-information-management": (c) => <SceneProductCard c={c} />,
  "inventory-management": (c) => <SceneShelf c={c} />,
  "target-management": (c) => <SceneTarget c={c} />,
  "scheme-and-offers": (c) => <SceneScheme c={c} />,
  "pricing-management": (c) => <ScenePriceTags c={c} />,
  "incentive-management": (c) => <SceneCoinStack c={c} />,
  // hr
  hrms: (c) => <SceneCelebrate c={c} />,
  "employee-rewards": (c) => <SceneMedal c={c} />,
  payroll: (c) => <ScenePayslip c={c} />,
  // gifting
  "corporate-gifting": (c) => <SceneGift c={c} />,
  "festive-gifting": (c) => <SceneFestive c={c} />,
  supergift: (c) => <SceneMultiBrand c={c} />,
  "vehicle-rewards": (c) => <ScenePodium c={c} />,
};

export default function Scene3D({ slug, tone, bare = false }: { slug: string; tone: string; bare?: boolean }) {
  const c = bright(tone);
  const scene = BY_SLUG[slug] ?? ((x: string) => <SceneGift c={x} />);
  /* only animate while on (or near) screen - keeps long pages smooth on phones */
  const ref = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) return setLive(true);
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { rootMargin: "250px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className="pointer-events-none absolute inset-0">
      {!bare && <div className="absolute inset-0" style={{ background: `radial-gradient(120% 90% at 50% 0%, ${c}55, ${c}10 60%, transparent)` }} />}
      {live && scene(c)}
    </div>
  );
}
