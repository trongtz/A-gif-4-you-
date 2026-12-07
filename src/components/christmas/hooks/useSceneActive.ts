"use client";

import { createContext, useContext } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

/** True while a panel or message covers the scene: animations should rest. */
export const ScenePausedContext = createContext(false);

/** Whether scene animation loops should run: not reduced-motion and not covered. */
export function useSceneActive(): boolean {
  const reduced = usePrefersReducedMotion();
  const paused = useContext(ScenePausedContext);
  return !reduced && !paused;
}
