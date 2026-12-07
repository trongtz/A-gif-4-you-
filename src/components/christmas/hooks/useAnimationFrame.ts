"use client";

import { useEffect, useRef } from "react";

/**
 * Runs `callback(time, delta)` every animation frame while `enabled`.
 * Pauses while the tab is hidden, resumes without a time jump, and
 * cancels on unmount. `delta` is in seconds and capped at 50 ms.
 */
export function useAnimationFrame(callback: (time: number, delta: number) => void, enabled = true) {
  const callbackRef = useRef(callback);
  useEffect(() => { callbackRef.current = callback; }, [callback]);

  useEffect(() => {
    if (!enabled) return;
    let frame = 0;
    let last = 0;

    const tick = (time: number) => {
      const delta = last ? Math.min((time - last) / 1000, 0.05) : 0;
      last = time;
      callbackRef.current(time, delta);
      frame = window.requestAnimationFrame(tick);
    };
    const start = () => { if (!frame) { last = 0; frame = window.requestAnimationFrame(tick); } };
    const stop = () => { window.cancelAnimationFrame(frame); frame = 0; };
    const onVisibility = () => (document.hidden ? stop() : start());

    if (!document.hidden) start();
    document.addEventListener("visibilitychange", onVisibility);
    return () => { stop(); document.removeEventListener("visibilitychange", onVisibility); };
  }, [enabled]);
}
