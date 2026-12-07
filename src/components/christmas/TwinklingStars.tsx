"use client";

import { useEffect, useRef } from "react";
import { useAnimationFrame } from "./hooks/useAnimationFrame";
import { usePrefersReducedMotion } from "./hooks/usePrefersReducedMotion";

type Star = { x: number; y: number; r: number; base: number; amp: number; speed: number; phase: number; warm: boolean; flare: boolean };
type Meteor = { x: number; y: number; vx: number; vy: number; life: number; age: number };

const SHOOTING_MIN = 12;
const SHOOTING_MAX = 28;

/** Star field on one canvas: soft sine twinkles plus an occasional shooting star. */
export function TwinklingStars() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const state = useRef({ stars: [] as Star[], meteor: null as Meteor | null, nextMeteor: 6, clock: 0, w: 0, h: 0 });
  const reduced = usePrefersReducedMotion();

  const draw = (time: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const s = state.current;
    ctx.clearRect(0, 0, s.w, s.h);
    const t = time / 1000;
    for (const star of s.stars) {
      const alpha = Math.max(0, Math.min(1, star.base + star.amp * Math.sin(t * star.speed + star.phase)));
      ctx.globalAlpha = alpha;
      ctx.fillStyle = star.warm ? "#ffe9bf" : "#e9f1ff";
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
      ctx.fill();
      if (star.flare) {
        const len = star.r * 5 * alpha;
        ctx.globalAlpha = alpha * 0.55;
        ctx.fillRect(star.x - len, star.y - 0.4, len * 2, 0.8);
        ctx.fillRect(star.x - 0.4, star.y - len, 0.8, len * 2);
      }
    }
    const m = s.meteor;
    if (m) {
      const fade = Math.sin(Math.PI * Math.min(1, m.age / m.life));
      const tailX = m.x - m.vx * 0.16, tailY = m.y - m.vy * 0.16;
      const gradient = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
      gradient.addColorStop(0, `rgba(255, 246, 220, ${0.95 * fade})`);
      gradient.addColorStop(1, "rgba(255, 246, 220, 0)");
      ctx.globalAlpha = 1;
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 1.6;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(m.x, m.y);
      ctx.lineTo(tailX, tailY);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const { width, height } = canvas.getBoundingClientRect();
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      canvas.getContext("2d")?.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.round(Math.min(150, (width * height) / 7000));
      state.current.w = width;
      state.current.h = height;
      state.current.stars = Array.from({ length: count }, () => {
        const big = Math.random() < 0.08;
        // Denser toward the top of the sky.
        const y = Math.pow(Math.random(), 1.5) * height;
        return { x: Math.random() * width, y, r: big ? 1.3 + Math.random() * 0.6 : 0.4 + Math.random() * 0.8, base: 0.35 + Math.random() * 0.35, amp: 0.15 + Math.random() * 0.3, speed: 0.4 + Math.random() * 1.2, phase: Math.random() * Math.PI * 2, warm: Math.random() < 0.25, flare: big };
      });
      draw(0);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    return () => observer.disconnect();
    // draw only reads refs
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useAnimationFrame((time, delta) => {
    const s = state.current;
    s.clock += delta;
    if (!s.meteor && s.clock >= s.nextMeteor) {
      const fromLeft = Math.random() < 0.5;
      const speed = 520 + Math.random() * 260;
      const angle = (18 + Math.random() * 16) * (Math.PI / 180);
      s.meteor = { x: fromLeft ? s.w * (0.05 + Math.random() * 0.4) : s.w * (0.55 + Math.random() * 0.4), y: s.h * (0.04 + Math.random() * 0.3), vx: speed * Math.cos(angle) * (fromLeft ? 1 : -1), vy: speed * Math.sin(angle), life: 0.9 + Math.random() * 0.5, age: 0 };
    }
    if (s.meteor) {
      const m = s.meteor;
      m.age += delta;
      m.x += m.vx * delta;
      m.y += m.vy * delta;
      if (m.age >= m.life) {
        s.meteor = null;
        s.clock = 0;
        s.nextMeteor = SHOOTING_MIN + Math.random() * (SHOOTING_MAX - SHOOTING_MIN);
      }
    }
    draw(time);
  }, !reduced);

  return <canvas ref={canvasRef} className="stars-canvas" aria-hidden="true" />;
}
