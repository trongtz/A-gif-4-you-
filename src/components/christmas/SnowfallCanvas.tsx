"use client";

import { useEffect, useRef } from "react";
import { useAnimationFrame } from "./hooks/useAnimationFrame";
import { usePrefersReducedMotion } from "./hooks/usePrefersReducedMotion";

type Tier = { density: number; size: [number, number]; fall: [number, number]; wind: number; alpha: [number, number]; softness: number };
type Flake = { x: number; y: number; size: number; fall: number; alpha: number; phase: number; sway: number; tier: number };

/** far → near. Near flakes are large, fast and soft-edged (the "out of focus" blur). */
const TIERS: Tier[] = [
  { density: 1 / 6500, size: [1, 2.2], fall: [18, 32], wind: 0.55, alpha: [0.35, 0.7], softness: 0.35 },
  { density: 1 / 16000, size: [2.4, 4], fall: [38, 62], wind: 0.85, alpha: [0.55, 0.9], softness: 0.5 },
  { density: 1 / 90000, size: [9, 16], fall: [80, 120], wind: 1.25, alpha: [0.18, 0.38], softness: 1 },
];
const MAX_FLAKES = 420;

/** Pre-rendered soft flake sprite; `softness` 1 = fully blurred disc. */
function makeSprite(softness: number) {
  const size = 64;
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = size;
  const ctx = sprite.getContext("2d")!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, "rgba(246, 250, 255, 1)");
  g.addColorStop(Math.max(0.05, 0.55 - softness * 0.5), "rgba(240, 246, 255, 0.95)");
  g.addColorStop(1, "rgba(235, 243, 255, 0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return sprite;
}

const rand = ([lo, hi]: [number, number]) => lo + Math.random() * (hi - lo);

function spawnFlake(width: number, height: number, tierIndex: number, anywhere: boolean): Flake {
  const tier = TIERS[tierIndex];
  return { x: Math.random() * (width + 200) - 100, y: anywhere ? Math.random() * height : -20 - Math.random() * 40, size: rand(tier.size), fall: rand(tier.fall), alpha: rand(tier.alpha), phase: Math.random() * Math.PI * 2, sway: 6 + Math.random() * 14, tier: tierIndex };
}

/** Three-depth snowfall with gusting wind, drawn on one canvas from sprites. */
export function SnowfallCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();
  const state = useRef({ flakes: [] as Flake[], sprites: [] as HTMLCanvasElement[], w: 0, h: 0, t: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reduced) return;
    const s = state.current;
    s.sprites = TIERS.map((tier) => makeSprite(tier.softness));
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      s.w = window.innerWidth;
      s.h = window.innerHeight;
      canvas.width = Math.round(s.w * ratio);
      canvas.height = Math.round(s.h * ratio);
      canvas.getContext("2d")?.setTransform(ratio, 0, 0, ratio, 0, 0);
      const area = s.w * s.h;
      const wanted = TIERS.reduce((sum, tier) => sum + area * tier.density, 0);
      const scale = Math.min(1, MAX_FLAKES / wanted);
      s.flakes = TIERS.flatMap((tier, i) => Array.from({ length: Math.max(i === 2 ? 3 : 0, Math.round(area * tier.density * scale)) }, () => spawnFlake(s.w, s.h, i, true)));
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });
    return () => window.removeEventListener("resize", resize);
  }, [reduced]);

  useAnimationFrame((_, delta) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const s = state.current;
    if (!ctx || !s.sprites.length) return;
    s.t += delta;
    // Gusting wind (px/s): a slow base breeze modulated by two slower waves.
    const wind = 14 + 22 * Math.sin(s.t * 0.11) * Math.sin(s.t * 0.043 + 1.3) + 8 * Math.sin(s.t * 0.37);
    ctx.clearRect(0, 0, s.w, s.h);
    for (let i = 0; i < s.flakes.length; i++) {
      const f = s.flakes[i];
      const tier = TIERS[f.tier];
      f.y += f.fall * delta;
      f.x += (wind * tier.wind + Math.cos(s.t * 0.8 + f.phase) * f.sway * 0.4) * delta;
      if (f.y > s.h + 24 || f.x > s.w + 120 || f.x < -120) {
        const next = spawnFlake(s.w, s.h, f.tier, false);
        if (f.x > s.w + 120) next.x = -60 - Math.random() * 40;
        s.flakes[i] = next;
        continue;
      }
      ctx.globalAlpha = f.alpha;
      const d = f.size * 2;
      ctx.drawImage(s.sprites[f.tier], f.x - f.size, f.y - f.size, d, d);
    }
    ctx.globalAlpha = 1;
  }, !reduced);

  if (reduced) return null;
  return <canvas ref={canvasRef} className="snowfall-canvas" aria-hidden="true" />;
}
