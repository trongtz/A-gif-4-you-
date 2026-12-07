"use client";

import { useEffect, useRef, useState } from "react";
import { useSceneActive } from "./hooks/useSceneActive";

/** Bright stars that twinkle (CSS opacity/scale only, composited). Positions in % of the sky layer. */
const TWINKLERS = [
  [8, 12, 0], [17, 34, 1.4], [26, 8, 2.9], [34, 26, 0.6], [43, 16, 3.6], [52, 38, 2.1], [61, 6, 1.1],
  [68, 30, 4.2], [77, 18, 0.3], [86, 40, 2.6], [93, 10, 3.3], [12, 48, 1.8], [39, 52, 4.8], [72, 54, 0.9],
] as const;

type Meteor = { id: number; left: number; top: number; flip: boolean };

const METEOR_GAP: [number, number] = [12000, 28000];

/**
 * The star field is painted once onto a canvas (no per-frame work). A handful
 * of brighter stars twinkle in CSS, and a shooting star crosses now and then.
 */
export function TwinklingStars() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const active = useSceneActive();
  const [meteor, setMeteor] = useState<Meteor | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const count = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const paint = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const { width, height } = canvas.getBoundingClientRect();
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const total = Math.round(Math.min(170, (width * height) / 6000));
      for (let i = 0; i < total; i++) {
        const big = Math.random() < 0.06;
        ctx.globalAlpha = 0.3 + Math.random() * 0.55;
        ctx.fillStyle = Math.random() < 0.25 ? "#ffe9bf" : "#e9f1ff";
        ctx.beginPath();
        ctx.arc(Math.random() * width, Math.pow(Math.random(), 1.5) * height, big ? 1.3 + Math.random() * 0.5 : 0.4 + Math.random() * 0.8, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    const observer = new ResizeObserver(paint);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!active) return;
    const schedule = (delay: number) => {
      timer.current = window.setTimeout(() => {
        count.current += 1;
        setMeteor({ id: count.current, left: 10 + Math.random() * 70, top: 4 + Math.random() * 26, flip: Math.random() < 0.5 });
        schedule(METEOR_GAP[0] + Math.random() * (METEOR_GAP[1] - METEOR_GAP[0]));
      }, delay);
    };
    schedule(5000);
    return () => window.clearTimeout(timer.current);
  }, [active]);

  return (
    <>
      <canvas ref={canvasRef} className="stars-canvas" aria-hidden="true" />
      {TWINKLERS.map(([x, y, delay], i) => (
        <span key={i} className="star-twinkle" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${-delay}s`, animationDuration: `${3.2 + (i % 4) * 0.7}s` }} aria-hidden="true" />
      ))}
      {active && meteor && (
        <span key={meteor.id} className={`shooting-star${meteor.flip ? " is-flipped" : ""}`} style={{ left: `${meteor.left}%`, top: `${meteor.top}%` }} onAnimationEnd={() => setMeteor(null)} aria-hidden="true" />
      )}
    </>
  );
}
