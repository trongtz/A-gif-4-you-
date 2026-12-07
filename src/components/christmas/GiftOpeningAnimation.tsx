"use client";

import { motion, type Transition } from "motion/react";

export type GiftPhase = "ready" | "opening" | "revealed";

type Props = { phase: GiftPhase; reduced: boolean; onOpen: () => void };

/** Total length of the opening sequence; the caller reveals the message after it. */
export const GIFT_OPEN_MS = 1650;
export const GIFT_OPEN_REDUCED_MS = 120;

const SPARKS = Array.from({ length: 12 }, (_, i) => {
  const angle = (i / 12) * Math.PI * 2 + (i % 2 ? 0.2 : 0);
  const dist = 90 + (i % 3) * 28;
  return { x: Math.cos(angle) * dist, y: Math.sin(angle) * dist * 0.8 - 30, size: 4 + (i % 3) * 2, delay: 0.92 + (i % 4) * 0.04 };
});

const at = (delay: number, duration: number, ease: Transition["ease"] = [0.2, 0.7, 0.2, 1]): Transition => ({ delay, duration, ease });

/**
 * The gift in the "Mở một món quà" panel, drawn in the same recipe as gift-1.svg but
 * with a separable lid, ribbon and bow: shake → ribbon unties → lid lifts → light bursts.
 */
export function GiftOpeningAnimation({ phase, reduced, onOpen }: Props) {
  const opening = phase === "opening";
  const open = phase !== "ready";
  const instant = { duration: 0.12 };

  return (
    <motion.button
      type="button"
      className="gift-opener"
      onClick={phase === "opening" ? undefined : onOpen}
      disabled={opening}
      aria-label={opening ? "Đang mở quà" : phase === "revealed" ? "Mở một món quà khác" : "Chạm để mở món quà"}
      initial={{ opacity: 0, scale: 0.9, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      whileHover={phase === "ready" && !reduced ? { y: -4, rotate: -1.5 } : undefined}
      whileTap={phase === "ready" ? { scale: 0.97 } : undefined}
    >
      <motion.span className="gift-opener-aura" aria-hidden="true" animate={{ opacity: open ? 0.9 : 0.55, scale: open ? 1.15 : 1 }} transition={reduced ? instant : at(0.8, 0.6)} />
      {!reduced && opening && (
        <>
          <motion.span className="gift-burst" aria-hidden="true" initial={{ opacity: 0, scale: 0.2 }} animate={{ opacity: [0, 1, 0], scale: [0.2, 2.4, 3.2] }} transition={at(0.82, 0.8, "easeOut")} />
          {SPARKS.map((spark, i) => (
            <motion.span key={i} className="gift-spark" aria-hidden="true" style={{ width: spark.size, height: spark.size }}
              initial={{ opacity: 0, x: 0, y: -10 }} animate={{ opacity: [0, 1, 0], x: spark.x, y: spark.y }} transition={at(spark.delay, 0.75, "easeOut")} />
          ))}
        </>
      )}
      <motion.svg
        viewBox="0 0 200 200"
        className="gift-opener-art"
        aria-hidden="true"
        animate={opening && !reduced ? { rotate: [0, -4, 4, -5, 5, -3, 0], scale: [1, 1.03, 1.03, 1.05, 1.05, 1.02, 1] } : { rotate: 0, scale: 1 }}
        transition={opening && !reduced ? at(0, 0.62, "easeInOut") : instant}
      >
        <defs>
          <linearGradient id="go-front" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c43c49" /><stop offset="1" stopColor="#9c2834" /></linearGradient>
          <radialGradient id="go-inside" cx="50%" cy="30%" r="70%"><stop offset="0" stopColor="#fff2c4" /><stop offset=".5" stopColor="#ffc86a" /><stop offset="1" stopColor="#7a2a33" /></radialGradient>
        </defs>
        {/* Box body */}
        <path d="M140 104 166 88v76l-26 16z" fill="#8f2632" />
        <path d="M44 104h96v76H44z" fill="url(#go-front)" />
        <g fill="#d4535f" opacity=".55">{[0, 1, 2, 3].map((row) => [0, 1, 2, 3, 4].map((col) => <circle key={`${row}-${col}`} cx={52 + col * 20 + (row % 2) * 10} cy={114 + row * 18} r={3} />))}</g>
        <path d="M44 104h96v10H44z" fill="#fff" opacity=".08" />
        <path d="M86 104h12v76H86z" fill="#e9c46a" />
        <path d="M88 104h3.5v76H88z" fill="#f6e2a6" opacity=".7" />
        <path d="m140 136 26-16v11l-26 16z" fill="#c7a14d" />
        {/* Light from inside once the lid is off */}
        <motion.path d="M44 104 70 88h96l-26 16z" fill="url(#go-inside)" initial={false} animate={{ opacity: open ? 1 : 0 }} transition={reduced ? instant : at(0.85, 0.35)} />
        {/* Lid */}
        <motion.g
          initial={false}
          animate={open ? { x: -26, y: -78, rotate: -22, opacity: phase === "revealed" ? 0 : 1 } : { x: 0, y: 0, rotate: 0, opacity: 1 }}
          transition={reduced ? instant : at(0.72, 0.6, [0.3, 1.4, 0.4, 1])}
          style={{ transformOrigin: "60px 92px" }}
        >
          <path d="m146 84 26-16v20l-26 16z" fill="#962a35" />
          <path d="M38 84 64 68h108l-26 16z" fill="#d85b66" />
          <path d="M38 84h108v20H38z" fill="#bf3a47" />
          <path d="M85 84h14v20H85z" fill="#e9c46a" />
          <path d="m85 84 26-16h14l-26 16z" fill="#f6e2a6" />
          <path d="m146 92 26-16v6l-26 16z" fill="#c7a14d" />
          {/* Bow unties first */}
          <motion.g
            initial={false}
            animate={open ? { scale: 0.2, opacity: 0, rotate: 40 } : { scale: 1, opacity: 1, rotate: 0 }}
            transition={reduced ? instant : at(0.5, 0.3, "easeIn")}
            style={{ transformOrigin: "105px 76px" }}
          >
            <path d="M105 76c-32-30-48-4-8 2z" fill="#e9c46a" />
            <path d="M105 76c32-32 50-6 8 2z" fill="#c9a24a" />
            <path d="M101 76c-18-18-28-4-10 0" fill="none" stroke="#fbe7b0" strokeWidth="2" opacity=".7" />
            <path d="m102 78-10 24 7-3 4 7zM108 78l12 22-7-2-3 7z" fill="#b8923e" />
            <ellipse cx="105" cy="76" rx="7.5" ry="6" fill="#f2d690" />
          </motion.g>
        </motion.g>
      </motion.svg>
    </motion.button>
  );
}
