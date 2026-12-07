"use client";

/* eslint-disable @next/next/no-img-element -- static SVG illustration */
import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "./hooks/usePrefersReducedMotion";

type Flight = { id: number; direction: "ltr" | "rtl"; duration: number; lift: number };

const FIRST_FLIGHT_MS = 6000;
const GAP_MS: [number, number] = [25000, 45000];

/**
 * The reindeer team crosses the sky now and then — never continuously. Mounted
 * only while flying; each crossing alternates direction and varies its arc.
 */
export function FlyingReindeer() {
  const reduced = usePrefersReducedMotion();
  const [flight, setFlight] = useState<Flight | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const count = useRef(0);

  const schedule = (delay: number) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      if (document.hidden) { schedule(4000); return; }
      count.current += 1;
      setFlight({ id: count.current, direction: count.current % 2 ? "ltr" : "rtl", duration: 9 + Math.random() * 3, lift: Math.round(Math.random() * 6 - 3) });
    }, delay);
  };

  useEffect(() => {
    if (reduced) return;
    schedule(FIRST_FLIGHT_MS);
    return () => window.clearTimeout(timer.current);
    // schedule only touches refs and a state setter
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  if (reduced || !flight) return null;
  return (
    <div
      key={flight.id}
      className={`reindeer-flight fly-${flight.direction}`}
      style={{ animationDuration: `${flight.duration}s`, "--lift": `${flight.lift}vh` } as React.CSSProperties}
      onAnimationEnd={(event) => {
        if (event.target !== event.currentTarget) return;
        setFlight(null);
        schedule(GAP_MS[0] + Math.random() * (GAP_MS[1] - GAP_MS[0]));
      }}
      aria-hidden="true"
    >
      <div className="reindeer-bob">
        <img src="/assets/christmas/reindeer-sleigh.svg" alt="" draggable={false} />
      </div>
    </div>
  );
}
