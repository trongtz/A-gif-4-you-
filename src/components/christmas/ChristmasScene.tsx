"use client";

/* eslint-disable @next/next/no-img-element -- static SVG illustrations; no raster optimisation applies */
import { useEffect, useRef, type ReactNode } from "react";
import { FlyingReindeer } from "./FlyingReindeer";
import { ScenePausedContext } from "./hooks/useSceneActive";
import { SnowfallCanvas } from "./SnowfallCanvas";
import { TwinklingStars } from "./TwinklingStars";
import { usePrefersReducedMotion } from "./hooks/usePrefersReducedMotion";
import { HOUSES } from "./sceneLayout";

type Props = { children: ReactNode; paused?: boolean };

/**
 * The night world: sky → stars → moon → hills → far forest → village → ground,
 * with the hero (children: the tree) between village and snowfall. Layers shift
 * with the pointer by depth via CSS variables; no React state changes per frame.
 */
export function ChristmasScene({ children, paused = false }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reduced || paused || !window.matchMedia("(pointer: fine)").matches) return;
    let frame = 0;
    let x = 0;
    let y = 0;
    const apply = () => {
      frame = 0;
      root.style.setProperty("--px", x.toFixed(3));
      root.style.setProperty("--py", y.toFixed(3));
    };
    const onMove = (event: PointerEvent) => {
      x = (event.clientX / window.innerWidth) * 2 - 1;
      y = (event.clientY / window.innerHeight) * 2 - 1;
      if (!frame) frame = window.requestAnimationFrame(apply);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.cancelAnimationFrame(frame);
      root.style.setProperty("--px", "0");
      root.style.setProperty("--py", "0");
    };
  }, [reduced, paused]);

  return (
    <ScenePausedContext.Provider value={paused}>
    <div ref={rootRef} className={`christmas-scene${paused ? " is-paused" : ""}`}>
      <div className="scene-sky" aria-hidden="true" />
      <div className="scene-layer layer-stars" style={{ "--depth": 0.12 } as React.CSSProperties} aria-hidden="true"><TwinklingStars /></div>
      <div className="scene-layer layer-moon" style={{ "--depth": 0.18 } as React.CSSProperties} aria-hidden="true">
        <img className="scene-moon" src="/assets/christmas/sky-moon.svg" alt="" draggable={false} />
      </div>
      <FlyingReindeer />
      <div className="scene-layer layer-hills" style={{ "--depth": 0.3 } as React.CSSProperties} aria-hidden="true">
        <img src="/assets/christmas/hills-far.svg" alt="" draggable={false} />
      </div>
      <div className="scene-layer layer-forest-far" style={{ "--depth": 0.45 } as React.CSSProperties} aria-hidden="true">
        <img src="/assets/christmas/forest-far.svg" alt="" draggable={false} />
      </div>
      <div className="scene-layer layer-village" style={{ "--depth": 0.62 } as React.CSSProperties} aria-hidden="true">
        <img src="/assets/christmas/forest-mid.svg" alt="" draggable={false} />
        {HOUSES.map((house) => (
          <div key={house.className} className={`scene-house ${house.className}`} style={{ aspectRatio: house.aspect }}>
            <img src={house.src} alt="" draggable={false} />
            <span className="chimney-smoke" style={{ left: `${house.chimney.x}%`, top: `${house.chimney.y}%` }}><i /><i /><i /></span>
          </div>
        ))}
      </div>
      <div className="scene-tree-light" aria-hidden="true" />
      <div className="scene-layer layer-ground" style={{ "--depth": 0.85 } as React.CSSProperties} aria-hidden="true">
        <img src="/assets/christmas/ground-snow.svg" alt="" draggable={false} />
      </div>
      <div className="scene-layer layer-hero" style={{ "--depth": 0.7 } as React.CSSProperties}>{children}</div>
      <SnowfallCanvas />
      <div className="scene-vignette" aria-hidden="true" />
    </div>
    </ScenePausedContext.Provider>
  );
}
