"use client";

import { useReducedMotion } from "motion/react";

/** True when the visitor asked the OS for reduced motion. False during SSR. */
export function usePrefersReducedMotion(): boolean {
  return useReducedMotion() ?? false;
}
