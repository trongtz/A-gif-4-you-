"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "./hooks/usePrefersReducedMotion";
import { LIGHT_ANCHORS } from "./treeAnchors";

/*
 * The canvas spans 160% × 120% of the tree box, offset by (−30%, −10%), so the
 * bulb halos can spill past the silhouette. It is painted once per resize —
 * no per-frame work. Life comes from a few CSS glints (opacity/scale only) and
 * rising motes (transform/opacity only), all of which the compositor animates
 * without touching the main thread.
 */
const BOX = { left: 0.3, top: 0.1, width: 1.6, height: 1.2 };
const TONES = [
  { core: "#fffbe8", mid: "#ffd27a", glow: "255, 204, 112" },
  { core: "#fff2d0", mid: "#ffb24d", glow: "255, 176, 80" },
  { core: "#ffffff", mid: "#fff1cf", glow: "255, 236, 190" },
];

const BULBS = LIGHT_ANCHORS.map((point, i) => ({
  x: (BOX.left + point.x / 100) / BOX.width,
  y: (BOX.top + point.y / 100) / BOX.height,
  tone: i % 7 === 3 ? 2 : i % 4 === 1 ? 1 : 0,
  alpha: 0.62 + ((i * 37) % 10) / 26,
}));

/** Every fifth bulb glints in turn; positions are % of the tree box. */
const GLINTS = LIGHT_ANCHORS.filter((_, i) => i % 5 === 2).map((point, i) => ({ x: point.x, y: point.y, delay: -((i * 1.37) % 4.6), duration: 2.8 + (i % 4) * 0.6 }));

/** Light motes drifting up through the branches; % of the tree box. */
const MOTES = [
  [38, 78, 0], [61, 70, 1.8], [47, 58, 3.4], [56, 86, 5.1], [32, 62, 6.6], [68, 82, 2.6], [44, 40, 4.4], [58, 48, 7.3], [50, 72, 8.4],
] as const;

function paintBulb(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, tone: (typeof TONES)[number]) {
  const halo = ctx.createRadialGradient(x, y, 0, x, y, r);
  halo.addColorStop(0, `rgba(${tone.glow}, .75)`);
  halo.addColorStop(0.18, `rgba(${tone.glow}, .32)`);
  halo.addColorStop(0.5, `rgba(${tone.glow}, .08)`);
  halo.addColorStop(1, `rgba(${tone.glow}, 0)`);
  ctx.fillStyle = halo;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
  const core = ctx.createRadialGradient(x - r * 0.03, y - r * 0.03, 0, x, y, r * 0.15);
  core.addColorStop(0, tone.core);
  core.addColorStop(0.55, tone.mid);
  core.addColorStop(1, "rgba(233, 143, 46, 0)");
  ctx.fillStyle = core;
  ctx.beginPath();
  ctx.arc(x, y, r * 0.15, 0, Math.PI * 2);
  ctx.fill();
}

/** The tree's string lights: a static painted layer plus composited glints and motes. */
export function ChristmasLights() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const paint = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      const { width, height } = canvas.getBoundingClientRect();
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const r = (width / BOX.width) * 0.042;
      for (const bulb of BULBS) {
        ctx.globalAlpha = Math.min(1, bulb.alpha);
        paintBulb(ctx, bulb.x * width, bulb.y * height, r, TONES[bulb.tone]);
      }
      ctx.globalAlpha = 1;
    };
    const observer = new ResizeObserver(paint);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="tree-lights-canvas" aria-hidden="true" />
      {!reduced && (
        <div className="tree-glints" aria-hidden="true">
          {GLINTS.map((g, i) => (
            <span key={i} className="bulb-glint" style={{ left: `${g.x}%`, top: `${g.y}%`, animationDelay: `${g.delay}s`, animationDuration: `${g.duration}s` }} />
          ))}
          {MOTES.map(([x, y, delay], i) => (
            <span key={`m${i}`} className="light-mote" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${-delay}s` }} />
          ))}
        </div>
      )}
    </>
  );
}
