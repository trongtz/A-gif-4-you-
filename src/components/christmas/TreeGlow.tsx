"use client";

import { useEffect, useRef } from "react";
import { useAnimationFrame } from "./hooks/useAnimationFrame";
import { usePrefersReducedMotion } from "./hooks/usePrefersReducedMotion";

type Mote = { x: number; y: number; vy: number; sway: number; phase: number; size: number; life: number; age: number };

/** Spawn inside a cone matching the tree silhouette (the canvas is 1.6× the tree box). */
function spawnMote(w: number, h: number, anywhere: boolean): Mote {
  const k = 0.15 + Math.random() * 0.8;
  const half = 0.42 * k + 0.08;
  const life = 5 + Math.random() * 6;
  return { x: w * (0.5 + (Math.random() * 2 - 1) * half * 0.62), y: h * (0.18 + k * 0.62), vy: 6 + Math.random() * 14, sway: 6 + Math.random() * 16, phase: Math.random() * Math.PI * 2, size: 3 + Math.random() * 6, life, age: anywhere ? Math.random() * life : 0 };
}

/** Glowing motes drifting up around the tree. The canvas extends past the tree box (see CSS). */
export function TreeGlow() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();
  const state = useRef({ motes: [] as Mote[], sprite: null as HTMLCanvasElement | null, w: 0, h: 0, t: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reduced) return;
    const s = state.current;
    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = 32;
    const sctx = sprite.getContext("2d")!;
    const g = sctx.createRadialGradient(16, 16, 0, 16, 16, 16);
    g.addColorStop(0, "rgba(255, 244, 205, 1)");
    g.addColorStop(0.3, "rgba(255, 205, 120, 0.55)");
    g.addColorStop(1, "rgba(255, 180, 90, 0)");
    sctx.fillStyle = g;
    sctx.fillRect(0, 0, 32, 32);
    s.sprite = sprite;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      const { width, height } = canvas.getBoundingClientRect();
      s.w = width;
      s.h = height;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      canvas.getContext("2d")?.setTransform(ratio, 0, 0, ratio, 0, 0);
      s.motes = Array.from({ length: width < 420 ? 16 : 28 }, () => spawnMote(width, height, true));
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [reduced]);

  useAnimationFrame((_, delta) => {
    const ctx = canvasRef.current?.getContext("2d");
    const s = state.current;
    if (!ctx || !s.sprite) return;
    s.t += delta;
    ctx.clearRect(0, 0, s.w, s.h);
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < s.motes.length; i++) {
      const m = s.motes[i];
      m.age += delta;
      if (m.age >= m.life) { s.motes[i] = spawnMote(s.w, s.h, false); continue; }
      m.y -= m.vy * delta;
      const x = m.x + Math.sin(s.t * 0.6 + m.phase) * m.sway;
      const fade = Math.sin(Math.PI * (m.age / m.life));
      ctx.globalAlpha = 0.75 * fade;
      ctx.drawImage(s.sprite, x - m.size, m.y - m.size, m.size * 2, m.size * 2);
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
  }, !reduced);

  if (reduced) return null;
  return <canvas ref={canvasRef} className="tree-glow-canvas" aria-hidden="true" />;
}
