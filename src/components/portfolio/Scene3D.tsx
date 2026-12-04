"use client";

import { motion } from "framer-motion";
import type { CSSProperties, ReactNode } from "react";
import {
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

type SceneFn = (c: string) => ReactNode;

const BY_SLUG: Record<string, SceneFn> = {
  // loyalty
  "channel-loyalty": (c) => <SceneNetwork c={c} />,
  loyaltyx: (c) => <SceneTiers c={c} />,
  "dealer-loyalty": (c) => <SceneTiers c={c} icon="trophy" />,
  "retailer-loyalty": (c) => <SceneQr c={c} />,
  "influencer-loyalty": (c) => <SceneNetwork c={c} center={<Star className="h-5 w-5" />} />,
  "customer-loyalty": (c) => <SceneTiers c={c} />,
  // rewards
  "reward-store": (c) => <SceneGift c={c} cards />,
  rewardx: (c) => <SceneGift c={c} />,
  "upi-rewards": (c) => <SceneTransfer c={c} />,
  "self-serve-portal": (c) => <SceneGift c={c} cards />,
  "qr-cashtoken": (c) => <SceneQr c={c} />,
  "siripay-reward-card": (c) => <SceneCard c={c} label="REWARD+" />,
  "card-issuance": (c) => <SceneCard c={c} label="PREPAID" />,
  // payments
  payouts: (c) => <SceneTransfer c={c} to="people" />,
  "payment-gateway": (c) => <SceneShield c={c} />,
  "bill-payments": (c) => <ScenePhone c={c} tiles={[Receipt, Zap, Building2, ShieldCheck, Smartphone, IndianRupee]} />,
  recharge: (c) => <ScenePhone c={c} tiles={[Smartphone, Wifi, Zap, Receipt, Star, IndianRupee]} />,
  // apis
  "gift-card-api": (c) => <SceneGift c={c} cards />,
  "travel-api": (c) => <ScenePlane c={c} />,
  "flights-api": (c) => <ScenePlane c={c} />,
  "bus-api": (c) => <SceneBus c={c} />,
  "train-api": (c) => <SceneTrain c={c} />,
  "hotels-api": (c) => <SceneHotel c={c} />,
  "holiday-packages-api": (c) => <SceneHoliday c={c} />,
  "experiences-api": (c) => <SceneExperience c={c} />,
  "gold-silver-api": () => <SceneGold />,
  "merchandise-api": (c) => <SceneBoxes c={c} />,
  "bbps-api": (c) => <SceneCode c={c} />,
  "verification-apis": (c) => <SceneVerify c={c} />,
  // build
  "fintech-app": (c) => <ScenePhone c={c} />,
  "custom-app": (c) => <ScenePhone c={c} tiles={[Smartphone, Star, Gift, Zap, Receipt, Plane]} />,
  "custom-software": (c) => <SceneCode c={c} />,
  // business software
  fsa: (c) => <SceneRoute c={c} />,
  crm: (c) => <SceneChart c={c} />,
  erp: (c) => <SceneChart c={c} />,
  // management suite
  "warehouse-management": (c) => <SceneBoxes c={c} />,
  "sales-force-automation": (c) => <SceneRoute c={c} />,
  "order-management": (c) => <SceneBoxes c={c} />,
  "product-information-management": (c) => <SceneCode c={c} />,
  "inventory-management": (c) => <SceneBoxes c={c} />,
  "target-management": (c) => <SceneTiers c={c} icon="trophy" />,
  "scheme-and-offers": (c) => <SceneGift c={c} />,
  "pricing-management": (c) => <SceneChart c={c} />,
  "incentive-management": (c) => <SceneTiers c={c} icon="trophy" />,
  // hr
  hrms: (c) => <SceneCelebrate c={c} />,
  "employee-rewards": (c) => <SceneGift c={c} />,
  payroll: (c) => <SceneTransfer c={c} to="people" />,
  // gifting
  "corporate-gifting": (c) => <SceneGift c={c} />,
  "festive-gifting": (c) => <SceneGift c={c} />,
  supergift: (c) => <SceneCard c={c} label="SUPERGIFT" chip={false} />,
  "vehicle-rewards": (c) => <ScenePodium c={c} />,
};

export default function Scene3D({ slug, tone, bare = false }: { slug: string; tone: string; bare?: boolean }) {
  const c = bright(tone);
  const scene = BY_SLUG[slug] ?? ((x: string) => <SceneGift c={x} />);
  return (
    <div className="pointer-events-none absolute inset-0">
      {!bare && <div className="absolute inset-0" style={{ background: `radial-gradient(120% 90% at 50% 0%, ${c}55, ${c}10 60%, transparent)` }} />}
      {scene(c)}
    </div>
  );
}
