"use client";

import { useEffect, useRef } from "react";

type Flake = { x: number; y: number; radius: number; speed: number; drift: number; opacity: number; phase: number };

export function SnowfallCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !context) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let frame = 0;
    let flakes: Flake[] = [];

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = reduced.matches ? 0 : width < 640 ? 32 : width < 1024 ? 58 : 90;
      flakes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 0.6 + Math.random() * 2.1,
        speed: 0.25 + Math.random() * 0.65,
        drift: 0.12 + Math.random() * 0.38,
        opacity: 0.18 + Math.random() * 0.54,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const render = (time: number) => {
      context.clearRect(0, 0, width, height);
      for (const flake of flakes) {
        flake.y += flake.speed;
        flake.x += Math.sin(time * 0.00045 + flake.phase) * flake.drift;
        if (flake.y > height + 5) { flake.y = -5; flake.x = Math.random() * width; }
        if (flake.x > width + 5) flake.x = -5;
        if (flake.x < -5) flake.x = width + 5;
        context.beginPath();
        context.fillStyle = `rgba(241, 247, 255, ${flake.opacity})`;
        context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        context.fill();
      }
      frame = window.requestAnimationFrame(render);
    };

    resize();
    frame = window.requestAnimationFrame(render);
    window.addEventListener("resize", resize, { passive: true });
    reduced.addEventListener("change", resize);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      reduced.removeEventListener("change", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="snowfall-canvas" aria-hidden="true" />;
}
