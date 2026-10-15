"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

// Motion skips transform animations for visitors who prefer reduced motion. Doing it here, rather
// than branching `initial` per component, keeps server and client HTML identical.
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
