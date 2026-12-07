"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "./hooks/usePrefersReducedMotion";
import { useSceneActive } from "./hooks/useSceneActive";

/*
 * Snowfall that costs no JavaScript per frame. Each depth is a sheet whose
 * flakes are painted once onto a small seamless tile (a canvas); the sheet is
 * then slid down by exactly one tile height, forever, as a compositor-only
 * transform animation. A wrapper sways each sheet sideways — the wind — also
 * on the compositor. Without a requestAnimationFrame loop the main thread stays
 * idle, which is what keeps phones smooth.
 */
type Sheet = { tile: number; count: number; size: [number, number]; alpha: [number, number]; softness: number; seconds: number; sway: number; swaySeconds: number };

/** far → near. Near flakes are large, few and soft-edged (the "out of focus" blur). */
const SHEETS: Sheet[] = [
  { tile: 300, count: 11, size: [1, 2.2], alpha: [0.35, 0.7], softness: 0.35, seconds: 12, sway: 18, swaySeconds: 7 },
  { tile: 360, count: 12, size: [1.2, 2.4], alpha: [0.3, 0.6], softness: 0.35, seconds: 16, sway: 14, swaySeconds: 9 },
  { tile: 440, count: 12, size: [2.4, 4], alpha: [0.55, 0.9], softness: 0.5, seconds: 8.5, sway: 30, swaySeconds: 6 },
  { tile: 900, count: 6, size: [9, 16], alpha: [0.18, 0.38], softness: 1, seconds: 8.5, sway: 46, swaySeconds: 5 },
];

const rand = ([lo, hi]: [number, number]) => lo + Math.random() * (hi - lo);

/** Paints one seamless tile: flakes near an edge are drawn again on the opposite side. */
function paintTile(sheet: Sheet, ratio: number) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = Math.round(sheet.tile * ratio);
  const ctx = canvas.getContext("2d")!;
  ctx.scale(ratio, ratio);
  const T = sheet.tile;
  for (let i = 0; i < sheet.count; i++) {
    const x = Math.random() * T;
    const y = Math.random() * T;
    const r = rand(sheet.size);
    const alpha = rand(sheet.alpha);
    for (const dx of [-T, 0, T]) for (const dy of [-T, 0, T]) {
      const cx = x + dx;
      const cy = y + dy;
      if (cx + r < 0 || cx - r > T || cy + r < 0 || cy - r > T) continue;
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      g.addColorStop(0, `rgba(246, 250, 255, ${alpha})`);
      g.addColorStop(Math.max(0.05, 0.55 - sheet.softness * 0.5), `rgba(240, 246, 255, ${alpha * 0.95})`);
      g.addColorStop(1, "rgba(235, 243, 255, 0)");
      ctx.fillStyle = g;
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    }
  }
  return canvas.toDataURL("image/png");
}

/** Three-depth snowfall with swaying wind, run entirely by the compositor. */
export function SnowfallCanvas() {
  const reduced = usePrefersReducedMotion();
  const active = useSceneActive();
  const sheetRefs = useRef<(HTMLDivElement | null)[]>([]);
  const animations = useRef<Animation[]>([]);

  useEffect(() => {
    if (reduced) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    animations.current = sheetRefs.current.flatMap((el, i) => {
      // A sheet hidden by CSS (phones skip one far sheet) is neither painted nor animated.
      if (!el || !el.offsetParent) return [];
      const sheet = SHEETS[i];
      el.style.backgroundImage = `url(${paintTile(sheet, ratio)})`;
      const anim = el.animate([{ transform: "translate3d(0, 0, 0)" }, { transform: `translate3d(0, ${sheet.tile}px, 0)` }], { duration: sheet.seconds * 1000, iterations: Infinity, easing: "linear" });
      anim.currentTime = Math.random() * sheet.seconds * 1000;
      return [anim];
    });
    return () => {
      animations.current.forEach((anim) => anim.cancel());
      animations.current = [];
    };
  }, [reduced]);

  useEffect(() => {
    animations.current.forEach((anim) => (active ? anim.play() : anim.pause()));
  }, [active, reduced]);

  if (reduced) return null;
  return (
    <div className="snowfall-canvas" aria-hidden="true">
      {SHEETS.map((sheet, i) => (
        <div key={i} className="snow-wind" style={{ "--sway": `${sheet.sway}px`, animationDuration: `${sheet.swaySeconds}s`, animationDelay: `${-i * 1.7}s` } as React.CSSProperties}>
          <div
            ref={(el) => { sheetRefs.current[i] = el; }}
            className="snow-sheet"
            style={{ top: -sheet.tile, height: `calc(100% + ${sheet.tile}px)`, backgroundSize: `${sheet.tile}px ${sheet.tile}px` }}
          />
        </div>
      ))}
    </div>
  );
}
